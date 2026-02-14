import React, { Suspense } from 'react';
import LoadingSpinner from './LoadingSpinner';

const PageLoader = ({ children }) => {
  return (
    <Suspense fallback={<LoadingSpinner fullScreen />}>
      {children}
    </Suspense>
  );
};

export default PageLoader;