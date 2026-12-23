'use client';
import React from 'react';

export default function MediaRenderer({
  mediaType = 'image',
  src,
  alt = '',
  className = '',
  style = undefined,
  controls = false,
}) {
  if (mediaType === 'video') {
    return (
      <video
        src={src}
        className={className}
        style={style}
        autoPlay
        loop
        muted
        playsInline
        controls={controls}
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
    />
  );
}
