'use client';

import React, { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import BackToTop from '@/utils/BackToTop';

import { useAosInit } from '@/utils/hooks/useAosInit';
import { useScrollToTopOnLoad } from '@/utils/hooks/useScrollToTopOnLoad';
import type { ReactNode } from 'react';

interface RootLayoutClientProps {
  children: ReactNode;
}

export function RootLayoutClient({ children }: RootLayoutClientProps) {
  const [isMounted, setIsMounted] = useState(false);
  
  useScrollToTopOnLoad();
  useAosInit();

  // Set mounted flag on client only
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Don't render anything until client is mounted to avoid hydration mismatches
  if (!isMounted) {
    return <>{children}</>;
  }

  return (
    <>
      {children}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      <BackToTop />
    </>
  );
}
