import React from 'react';
import { Spin } from 'antd';

const LoadingSpinner = ({ size = 'large', tip = 'Loading...' }) => {
  return (
    <div className="flex justify-center items-center p-8">
      <Spin size={size} tip={tip} />
    </div>
  );
};

export default LoadingSpinner;