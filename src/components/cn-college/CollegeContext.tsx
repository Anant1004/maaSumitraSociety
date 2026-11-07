import React, { createContext, useContext } from 'react';
import { Link as RouterLink, LinkProps } from 'react-router-dom';

const CollegeBaseContext = createContext<string>('/institutions/chhotanagpur-inter-college');

export function CollegeBaseProvider({
  base,
  children
}: {
  base: string;
  children: React.ReactNode;
}) {
  return (
    <CollegeBaseContext.Provider value={base}>
      {children}
    </CollegeBaseContext.Provider>
  );
}

export function useCollegeBase() {
  return useContext(CollegeBaseContext);
}

/**
 * Resolves a college-internal route against the active base path.
 * e.g., resolveCollegeRoute('/about', '/institutions/chhotanagpur-inter-college')
 * -> '/institutions/chhotanagpur-inter-college/about'
 */
export function resolveCollegeRoute(path: string | undefined, base: string): string {
  if (!path) return base;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('tel:') ||
    path.startsWith('mailto:') ||
    path === '#'
  ) {
    return path;
  }

  // Handle hash anchor links like "#courses" or "/about#vision"
  const [pathname, hash] = path.split('#');
  const hashPart = hash ? `#${hash}` : '';

  if (pathname === '' || pathname === '/') {
    return `${base}${hashPart}`;
  }

  // Already prefixed
  if (pathname.startsWith(base)) {
    return `${pathname}${hashPart}`;
  }

  // If already pointing to society root routes, don't change
  if (
    pathname === '/degree-college' ||
    pathname.startsWith('/degree-college') ||
    pathname === '/institution/maa-sumitra-ki-pathshala' ||
    pathname.startsWith('/institution/') ||
    pathname.startsWith('/institutions/') ||
    pathname === '/about-society' ||
    pathname === '/vision-mission'
  ) {
    return `${pathname}${hashPart}`;
  }

  // Clean path
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${cleanPath}${hashPart}`;
}

/**
 * Drop-in replacement for Link that automatically prefixes the active college base path.
 */
export const CollegeLink = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ to, children, ...props }, ref) => {
    const base = useCollegeBase();
    const resolvedTo = typeof to === 'string' ? resolveCollegeRoute(to, base) : to;
    return (
      <RouterLink ref={ref} to={resolvedTo} {...props}>
        {children}
      </RouterLink>
    );
  }
);
CollegeLink.displayName = 'CollegeLink';
