import { useState } from 'react';
import { 
  FaShoppingCart, 
  FaTrash, 
  FaPlus, 
  FaMinus, 
  FaArrowRight,
  FaTruck,
  FaShieldAlt,
  FaCreditCard,
  FaStore
} from 'react-icons/fa';
import Image from './Image';
import { defaultImages } from '../config/images';

const Cart = ({ cart, onUpdateCart, onRemoveItem, onClearCart, onCheckout }) => {
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  // Facteur de conversion
  const EUR_TO_TND = 3.33;

  // Calculer le total en DT
  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 300 ? 0 : 29.97; // ~9.99€ en DT
    const discount = couponApplied ? subtotal * 0.1 : 0; // 10% de réduction
    const total = subtotal + shipping - discount;
    
    return { subtotal, shipping, discount, total };
  };

  const totals = calculateTotals();

  // Formater le prix en DT
  const formatPrice = (price) => {
    return price.toLocaleString('fr-TN', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    });
  };

  // Appliquer un coupon
  const applyCoupon = () => {
    if (coupon.toLowerCase() === 'kartona10') {
      setCouponApplied(true);
    }
  };

  // Mettre à jour la quantité
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      onRemoveItem(id);
    } else {
      onUpdateCart(id, newQuantity);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Mon Panier</h1>
        <p className="text-gray-600">
          {cart.length} article{cart.length > 1 ? 's' : ''} dans votre panier
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-xl shadow-card p-12 text-center">
          <FaShoppingCart className="text-6xl text-gray-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-700 mb-3">Votre panier est vide</h2>
          <p className="text-gray-500 mb-8">
            Découvrez nos produits et ajoutez-les à votre panier
          </p>
          <button 
            onClick={() => window.location.href = '/#products'}
            className="btn-primary inline-flex items-center"
          >
            <FaStore className="mr-2" />
            Voir les produits
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles du panier */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-card overflow-hidden">
              {/* En-tête du tableau */}
              <div className="border-b border-gray-200">
                <div className="grid grid-cols-12 p-4 text-sm font-medium text-gray-500">
                  <div className="col-span-5">Produit</div>
                  <div className="col-span-2 text-center">Prix</div>
                  <div className="col-span-3 text-center">Quantité</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>
              </div>

              {/* Articles */}
              <div className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="grid grid-cols-12 items-center">
                      {/* Produit */}
                      <div className="col-span-5">
                        <div className="flex items-center">
                          <Image
                            src={item.image || defaultImages.product}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover mr-4"
                          />
                          <div>
                            <h3 className="font-medium text-gray-800">{item.name}</h3>
                            <p className="text-sm text-gray-500">{item.supplier}</p>
                            <div className="flex items-center mt-1">
                              <span className={`badge ${
                                item.status === 'en stock' ? 'badge-success' :
                                item.status === 'limité' ? 'badge-warning' : 'badge-danger'
                              } text-xs`}>
                                {item.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Prix unitaire */}
                      <div className="col-span-2 text-center">
                        <span className="font-bold text-gray-800">{formatPrice(item.price)} DT</span>
                        {item.oldPrice && (
                          <p className="text-sm text-gray-400 line-through">
                            {formatPrice(item.oldPrice)} DT
                          </p>
                        )}
                      </div>

                      {/* Quantité */}
                      <div className="col-span-3">
                        <div className="flex items-center justify-center">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-lg hover:bg-gray-100"
                          >
                            <FaMinus className="text-gray-500" />
                          </button>
                          <span className="w-12 h-8 flex items-center justify-center border-y border-gray-300">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-lg hover:bg-gray-100"
                          >
                            <FaPlus className="text-gray-500" />
                          </button>
                        </div>
                      </div>

                      {/* Total et actions */}
                      <div className="col-span-2">
                        <div className="flex items-center justify-end space-x-4">
                          <span className="font-bold text-lg text-gray-800 tn-price">
                            {formatPrice(item.price * item.quantity)} DT
                          </span>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-red-500 hover:text-red-700 p-2"
                            title="Supprimer"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions du panier */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex justify-between">
                  <button
                    onClick={onClearCart}
                    className="text-red-600 hover:text-red-800 font-medium"
                  >
                    Vider le panier
                  </button>
                  <button
                    onClick={() => window.location.href = '/#products'}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Continuer les achats
                  </button>
                </div>
              </div>
            </div>

            {/* Coupon */}
            <div className="mt-6 bg-white rounded-xl shadow-card p-6">
              <h3 className="font-bold text-gray-800 mb-4">Code promo</h3>
              <div className="flex">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Entrez votre code promo"
                  className="input-field rounded-r-none"
                  disabled={couponApplied}
                />
                <button
                  onClick={applyCoupon}
                  className="bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700 disabled:bg-gray-400"
                  disabled={couponApplied}
                >
                  {couponApplied ? 'Appliqué' : 'Appliquer'}
                </button>
              </div>
              {couponApplied && (
                <p className="text-green-600 text-sm mt-2">
                  Coupon "KARTONA10" appliqué ! 10% de réduction
                </p>
              )}
            </div>

            {/* Avantages */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-xl p-4 flex items-center">
                <FaTruck className="text-blue-600 text-2xl mr-3" />
                <div>
                  <h4 className="font-bold text-gray-800">Livraison gratuite</h4>
                  <p className="text-sm text-gray-600">À partir de 300 DT d'achat</p>
                </div>
              </div>
              <div className="bg-green-50 rounded-xl p-4 flex items-center">
                <FaShieldAlt className="text-green-600 text-2xl mr-3" />
                <div>
                  <h4 className="font-bold text-gray-800">Paiement sécurisé</h4>
                  <p className="text-sm text-gray-600">SSL 256-bit</p>
                </div>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 flex items-center">
                <FaCreditCard className="text-purple-600 text-2xl mr-3" />
                <div>
                  <h4 className="font-bold text-gray-800">Retour gratuit</h4>
                  <p className="text-sm text-gray-600">30 jours pour changer d'avis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Récapitulatif */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-card p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Récapitulatif</h3>

              {/* Détails du total */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-medium tn-price">{formatPrice(totals.subtotal)} DT</span>
                </div>
                
                {totals.discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Réduction</span>
                    <span className="font-medium text-green-600">-{formatPrice(totals.discount)} DT</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Livraison</span>
                  <span className={totals.shipping === 0 ? "text-green-600 font-medium" : "font-medium"}>
                    {totals.shipping === 0 ? 'Gratuite' : `${formatPrice(totals.shipping)} DT`}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">Total</span>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600 tn-price">
                      {formatPrice(totals.total)} DT
                    </div>
                    <p className="text-sm text-gray-500">TVA incluse</p>
                  </div>
                </div>
              </div>

              {/* Bouton de commande */}
              <button
                onClick={onCheckout}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all flex items-center justify-center shadow-lg"
              >
                Passer la commande
                <FaArrowRight className="ml-2" />
              </button>

              {/* Options de paiement */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-3">Paiement sécurisé par :</p>
                <div className="flex space-x-3">
                  <div className="w-12 h-8 bg-gray-200 rounded-md"></div>
                  <div className="w-12 h-8 bg-gray-200 rounded-md"></div>
                  <div className="w-12 h-8 bg-gray-200 rounded-md"></div>
                  <div className="w-12 h-8 bg-gray-200 rounded-md"></div>
                </div>
              </div>

              {/* Garanties */}
              <div className="mt-6 text-sm text-gray-500">
                <p className="flex items-center mb-2">
                  <FaShieldAlt className="mr-2 text-green-500" />
                  Paiement 100% sécurisé
                </p>
                <p className="flex items-center">
                  <FaTruck className="mr-2 text-blue-500" />
                  Livraison en 24-48h
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;