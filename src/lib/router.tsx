import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePathname(raw: string): string {
  if (!raw || raw === '/') return '/';
  return raw.replace(/\/+$/, '') || '/';
}

function scrollToTarget(hash: string) {
  if (hash) {
    const id = hash.replace(/^#/, '');
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePathname(window.location.pathname),
    hash: window.location.hash,
  }));

  useEffect(() => {
    const handlePopState = () => {
      const nextPathname = normalizePathname(window.location.pathname);
      const nextHash = window.location.hash;
      setLocationState({ pathname: nextPathname, hash: nextHash });
      scrollToTarget(nextHash);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (locationState.hash) {
      scrollToTarget(locationState.hash);
    }
  }, [locationState.pathname, locationState.hash]);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPathname = normalizePathname(url.pathname);
    const nextHash = url.hash;
    const fullTarget = `${nextPathname}${nextHash}`;

    if (
      nextPathname !== normalizePathname(window.location.pathname) ||
      nextHash !== window.location.hash
    ) {
      window.history.pushState({}, '', fullTarget);
    }

    setLocationState({ pathname: nextPathname, hash: nextHash });
    scrollToTarget(nextHash);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        pathname: locationState.pathname,
        hash: locationState.hash,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function AppLink({ to, onClick, children, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
