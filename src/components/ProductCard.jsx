import { useState } from 'react';
import PropTypes from 'prop-types';
import { 
  FaShoppingCart, 
  FaBalanceScale, 
  FaStar, 
  FaRegStar,
  FaHeart,
  FaRegHeart,
  FaTag,
  FaBox,
  FaTruck,
  FaEye
} from 'react-icons/fa';
import { getRandomProductImage, defaultImages } from '../config/images';
import Image from './Image';

const ProductCard = ({ 
  product, 
  onAddToCart, 
  onCompare,
  onToggleFavorite,
  onViewDetails,
  isFavorite = false,
  showActions = true
}) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Utiliser une image par défaut si aucune image n'est fournie
  const imageUrl = product.image || getRandomProductImage();
  
  // Rendu des étoiles de notation
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-gray-300" />);
      }
    }
    
    return stars;
  };

  // Formater le prix en DT
  const formatPrice = (price) => {
    return price.toLocaleString('fr-TN', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    });
  };

  // Obtenir la couleur du statut
  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'en stock': return 'badge-success';
      case 'rupture': return 'badge-danger';
      case 'limité': return 'badge-warning';
      case 'en cours': return 'badge-info';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculer le pourcentage d'économie
  const calculateSavings = () => {
    if (!product.oldPrice) return null;
    const savings = ((product.oldPrice - product.price) / product.oldPrice) * 100;
    return Math.round(savings);
  };

  return (
    <div 
      className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 animate-fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div className="relative overflow-hidden">
        <div className="h-48 bg-gray-100">
          <Image 
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            fallbackSrc={defaultImages.product}
          />
          
          {/* Overlay on hover */}
          {isHovered && showActions && (
            <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center transition-opacity duration-300">
              <div className="flex space-x-2">
                <button 
                  onClick={() => onViewDetails?.(product)}
                  className="bg-white text-gray-800 p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                  title="Voir détails"
                >
                  <FaEye />
                </button>
                <button 
                  onClick={() => onAddToCart(product)}
                  className="btn-primary flex items-center px-4 py-2 rounded-full"
                >
                  <FaShoppingCart className="mr-2" />
                  Ajouter
                </button>
              </div>
            </div>
          )}
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-2">
            {product.discount && (
              <span className="badge badge-danger shadow-md">
                <FaTag className="mr-1" /> -{product.discount}%
              </span>
            )}
            {product.isNew && (
              <span className="badge badge-info shadow-md">
                Nouveau
              </span>
            )}
            {calculateSavings() && (
              <span className="badge badge-success shadow-md">
                Économisez {calculateSavings()}%
              </span>
            )}
          </div>
          
          {/* Favorite button */}
          {showActions && (
            <button 
              onClick={() => onToggleFavorite(product.id)}
              className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors"
              title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
            >
              {isFavorite ? (
                <FaHeart className="text-red-500" />
              ) : (
                <FaRegHeart className="text-gray-400 hover:text-red-500" />
              )}
            </button>
          )}
        </div>
        
        {/* Supplier badge */}
        <div className="absolute bottom-3 right-3">
          <span className="badge badge-info text-xs">
            {product.supplier}
          </span>
        </div>
      </div>
      
      {/* Product content */}
      <div className="p-5">
        {/* Category */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {product.category}
          </span>
          <div className="flex items-center text-sm">
            <FaTruck className="text-gray-400 mr-1" />
            <span className="text-gray-600">Gratuit</span>
          </div>
        </div>
        
        {/* Name and description */}
        <h3 className="font-bold text-lg text-gray-800 mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 min-h-[40px]">
          {product.description}
        </p>
        
        {/* Rating and stock */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1">
            {renderStars(product.rating || 0)}
            <span className="text-sm text-gray-500 ml-2">
              ({product.reviewCount || 0})
            </span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <FaBox className="mr-1" />
            <span>{product.stock || 0} unités</span>
          </div>
        </div>
        
        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold text-blue-600 tn-price">
              {formatPrice(product.price)} DT
            </p>
            {product.oldPrice && (
              <p className="text-sm text-gray-400 line-through">
                {formatPrice(product.oldPrice)} DT
              </p>
            )}
          </div>
          
          {/* Status */}
          <span className={`badge ${getStatusColor(product.status)}`}>
            {product.status || 'en stock'}
          </span>
        </div>
        
        {/* Action buttons */}
        {showActions && (
          <div className="flex space-x-2">
            <button
              onClick={() => onCompare(product)}
              className="flex-1 border border-blue-600 text-blue-600 px-4 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center font-medium"
            >
              <FaBalanceScale className="mr-2" />
              Comparer
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-lg hover:opacity-90 transition-all flex items-center justify-center font-medium shadow-md"
            >
              <FaShoppingCart className="mr-2" />
              Panier
            </button>
          </div>
        )}
        
        {/* Additional info */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
            <div className="flex items-center">
              <FaTag className="mr-1" />
              <span>Garantie {product.warranty || '2 ans'}</span>
            </div>
            <div className="flex items-center">
              <FaTruck className="mr-1" />
              <span>Livraison {product.deliveryTime || '24-48h'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    oldPrice: PropTypes.number,
    category: PropTypes.string,
    description: PropTypes.string,
    rating: PropTypes.number,
    reviewCount: PropTypes.number,
    stock: PropTypes.number,
    supplier: PropTypes.string,
    status: PropTypes.string,
    discount: PropTypes.number,
    isNew: PropTypes.bool,
    warranty: PropTypes.string,
    deliveryTime: PropTypes.string,
    image: PropTypes.string
  }).isRequired,
  onAddToCart: PropTypes.func,
  onCompare: PropTypes.func,
  onToggleFavorite: PropTypes.func,
  onViewDetails: PropTypes.func,
  isFavorite: PropTypes.bool,
  showActions: PropTypes.bool
};

ProductCard.defaultProps = {
  onAddToCart: () => console.log('Ajouter au panier'),
  onCompare: () => console.log('Comparer produit'),
  onToggleFavorite: () => console.log('Toggle favori'),
  onViewDetails: () => console.log('Voir détails'),
  isFavorite: false,
  showActions: true
};

export default ProductCard;