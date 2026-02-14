import React from 'react';
import { Spin } from 'antd';

const LoadingSpinner = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-12">
      <Spin size="large" />
    </div>
  );
};

export default LoadingSpinner;