import { useState } from 'react';
import { defaultImages } from '../config/images';

const Image = ({ 
  src, 
  alt, 
  className = '', 
  fallbackSrc = defaultImages.noImage,
  width,
  height,
  ...props 
}) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative inline-block">
      {loading && (
        <div className={`absolute inset-0 bg-gray-200 animate-pulse rounded ${className}`}></div>
      )}
      <img
        src={error ? fallbackSrc : src}
        alt={alt}
        className={`${className} ${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        width={width}
        height={height}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
        onLoad={() => setLoading(false)}
        loading="lazy"
        {...props}
      />
    </div>
  );
};

export default Image;