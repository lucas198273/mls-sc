// src/hooks/usePreviousRoute.ts

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const usePreviousRoute = () => {
  const location = useLocation();

  useEffect(() => {
    const currentPath =
      location.pathname +
      location.search;

    const lastPath =
      sessionStorage.getItem(
        'current_route'
      );

    const isProductPage =
      location.pathname.includes(
        '/produto'
      );

    if (
      lastPath &&
      !isProductPage
    ) {
      sessionStorage.setItem(
        'previous_route',
        lastPath
      );
    }

    sessionStorage.setItem(
      'current_route',
      currentPath
    );

  }, [
    location.pathname,
    location.search
  ]);
};