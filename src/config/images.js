// Fichier de configuration des images
export const placeholderImages = {
  products: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop'
  ],
  avatars: [
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
  ],
  backgrounds: [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=400&fit=crop'
  ]
};

export const defaultImages = {
  product: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop',
  logo: '/images/icons/kartona-logo.png',
  background: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop',
  noImage: '/images/placeholders/no-image.jpg'
};

// Fonctions utilitaires
export const getRandomProductImage = () => {
  const images = placeholderImages.products;
  return images[Math.floor(Math.random() * images.length)];
};

export const getRandomAvatar = () => {
  const images = placeholderImages.avatars;
  return images[Math.floor(Math.random() * images.length)];
};

export const getRandomBackground = () => {
  const images = placeholderImages.backgrounds;
  return images[Math.floor(Math.random() * images.length)];
};

// Catégories d'images
export const categoryImages = {
  electronics: [
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop'
  ],
  furniture: [
    'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop'
  ],
  clothing: [
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop'
  ]
};

export const getCategoryImage = (category) => {
  return categoryImages[category]?.[0] || getRandomProductImage();
};