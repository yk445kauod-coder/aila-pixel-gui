import React from 'react';

export type IconName = 
  | 'home' 
  | 'chat' 
  | 'settings' 
  | 'user' 
  | 'power' 
  | 'check' 
  | 'close' 
  | 'search' 
  | 'star' 
  | 'heart';

type IconSize = 'small' | 'medium' | 'large';

interface PixelIconProps {
  name: IconName;
  size?: IconSize;
  className?: string;
  alt?: string;
}

/**
 * PixelIcon Component
 * 
 * Displays premium pixel art icons from generated PNG images.
 * Supports multiple sizes and seamless integration with UI components.
 * 
 * Design: Retro arcade icons with golden orange color scheme
 */

const iconMap: Record<IconName, string> = {
  home: '/pixel/icon-home.svg',
  chat: '/pixel/icon-chat.svg',
  settings: '/pixel/icon-settings.svg',
  user: '/pixel/icon-user.svg',
  power: '/pixel/icon-power.svg',
  check: '/pixel/icon-check.svg',
  close: '/pixel/icon-close.svg',
  search: '/pixel/icon-search.svg',
  star: '/pixel/icon-star.svg',
  heart: '/pixel/icon-heart.svg',
};

const sizeMap: Record<IconSize, string> = {
  small: 'w-5 h-5',
  medium: 'w-6 h-6',
  large: 'w-8 h-8',
};

export const PixelIcon: React.FC<PixelIconProps> = ({
  name,
  size = 'medium',
  className = '',
  alt = name,
}) => {
  return (
    <img
      src={iconMap[name]}
      alt={alt}
      className={`
        ${sizeMap[size]}
        object-contain
        inline-block
        ${className}
      `}
      style={{
        imageRendering: 'crisp-edges',
      }}
    />
  );
};

export default PixelIcon;
