import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { SHOP_PRODUCTS, SHOP_SEGMENTS } from './src/data/catalog.ts';
import type { ShopColour, ShopProduct, ShopSegment, ShopSize } from './src/types/product.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const newsletterSubscribers = new Set<string>();
const contactMessages: {
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}[] = [];

function filterCatalog(
  products: ShopProduct[],
  segmentParam?: string,
  coloursParam?: string,
  sizesParam?: string,
): ShopProduct[] {
  let result = [...products];

  if (segmentParam && segmentParam.trim()) {
    const targetSegment = segmentParam.trim().toLowerCase() as Lowercase<ShopSegment>;
    result = result.filter((p) => p.segment.toLowerCase() === targetSegment);
  }

  if (coloursParam && coloursParam.trim()) {
    const requestedColours = new Set(
      coloursParam
        .split(',')
        .map((c) => c.trim().toLowerCase())
        .filter(Boolean),
    );
    if (requestedColours.size > 0) {
      result = result.filter((p) => requestedColours.has(p.colour.toLowerCase() as Lowercase<ShopColour>));
    }
  }

  if (sizesParam && sizesParam.trim()) {
    const requestedSizes = new Set(
      sizesParam
        .split(',')
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean),
    );
    if (requestedSizes.size > 0) {
      result = result.filter((p) =>
        p.sizes.some((sz) => requestedSizes.has(sz.toUpperCase() as Uppercase<ShopSize>)),
      );
    }
  }

  return result;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  // --- REST API: Products (3 Segments: Essential, Signature, Prestige; 6 Colourways) ---
  app.get('/api/products', (req: Request, res: Response) => {
    const segment = typeof req.query.segment === 'string' ? req.query.segment : undefined;
    const colours = typeof req.query.colours === 'string' ? req.query.colours : undefined;
    const sizes = typeof req.query.sizes === 'string' ? req.query.sizes : undefined;

    const products = filterCatalog(SHOP_PRODUCTS, segment, colours, sizes);
    res.json({ products, segments: SHOP_SEGMENTS, total: products.length });
  });

  app.get('/api/products/:slug', (req: Request, res: Response) => {
    const product = SHOP_PRODUCTS.find((p) => p.slug === req.params.slug || p.id === req.params.slug);
    if (!product) {
      return res.status(404).json({ error: 'Garment not found in the LINFLAX collection.' });
    }
    return res.json({ product });
  });

  // --- REST API: Newsletter ---
  app.post('/api/newsletter', (req: Request, res: Response) => {
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
      return res.status(400).json({
        ok: false,
        message: 'Please enter a valid email address.',
      });
    }

    if (newsletterSubscribers.has(rawEmail)) {
      return res.status(200).json({
        ok: true,
        alreadySubscribed: true,
        message: 'You are already subscribed to LINFLAX updates.',
      });
    }

    newsletterSubscribers.add(rawEmail);
    return res.status(201).json({
      ok: true,
      alreadySubscribed: false,
      message: 'Thank you for joining LINFLAX. Look out for new collections and linen stories.',
    });
  });

  // --- REST API: Contact Concierge ---
  app.post('/api/contact', (req: Request, res: Response) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : 'General Inquiry';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (name.length < 2) {
      return res.status(400).json({ ok: false, message: 'Please enter your name.' });
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ ok: false, message: 'Please enter a valid email address.' });
    }
    if (message.length < 10) {
      return res.status(400).json({
        ok: false,
        message: 'Please share a brief note (at least 10 characters) so our atelier can assist you.',
      });
    }

    contactMessages.push({
      name,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    });

    return res.status(201).json({
      ok: true,
      message: 'Thank you for writing to LINFLAX. Our team will reply within one business day.',
    });
  });

  // --- Vite dev middleware or static production build ---
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LINFLAX storefront & API listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start LINFLAX server:', err);
  process.exit(1);
});
