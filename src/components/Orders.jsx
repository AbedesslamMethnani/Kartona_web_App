import { useState } from 'react';
import { 
  FaBoxOpen, 
  FaTruck, 
  FaCheckCircle, 
  FaClock,
  FaTimesCircle,
  FaEye,
  FaDownload,
  FaStar,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';
import OrderTable from './OrderTable';

const Orders = ({ orders, onViewOrder, onReorder, onCancelOrder }) => {
  const [activeTab, setActiveTab] = useState('all');

  // Statistiques
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'en attente').length,
    delivered: orders.filter(o => o.status === 'livrée').length,
    cancelled: orders.filter(o => o.status === 'annulée').length,
  };

  // Commandes par statut
  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeTab);

  // Détails d'une commande
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Télécharger la facture
  const downloadInvoice = (orderId) => {
    console.log('Télécharger facture:', orderId);
  };

  // Évaluer une commande
  const rateOrder = (orderId, rating) => {
    console.log('Évaluer commande:', orderId, rating);
  };

  // Fonction pour extraire le montant numérique d'une chaîne "XX.XXX DT"
  const extractAmount = (priceStr) => {
    if (!priceStr) return 0;
    const match = priceStr.match(/[\d,\.]+/);
    if (!match) return 0;
    return parseFloat(match[0].replace(',', ''));
  };

  // Formater le prix
  const formatPrice = (price) => {
    if (typeof price === 'string') {
      return price;
    }
    return price.toLocaleString('fr-TN', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    });
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Mes Commandes</h1>
        <p className="text-gray-600">
          Consultez l'historique et suivez vos commandes
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
              <FaBoxOpen className="text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mr-4">
              <FaClock className="text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-600">En attente</p>
              <p className="text-2xl font-bold text-gray-800">{stats.pending}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-4">
              <FaTruck className="text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Livrées</p>
              <p className="text-2xl font-bold text-gray-800">{stats.delivered}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 mr-4">
              <FaTimesCircle className="text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Annulées</p>
              <p className="text-2xl font-bold text-gray-800">{stats.cancelled}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex flex-wrap -mb-px">
            {[
              { id: 'all', label: 'Toutes', count: stats.total },
              { id: 'en attente', label: 'En attente', count: stats.pending },
              { id: 'en cours', label: 'En cours', count: 0 },
              { id: 'expédiée', label: 'Expédiées', count: 0 },
              { id: 'livrée', label: 'Livrées', count: stats.delivered },
              { id: 'annulée', label: 'Annulées', count: stats.cancelled },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-4 font-medium text-sm border-b-2 transition-colors flex items-center ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tableau des commandes */}
      <div className="mb-8">
        <OrderTable
          orders={filteredOrders}
          onView={(order) => {
            setSelectedOrder(order);
            onViewOrder(order);
          }}
          onEdit={onReorder}
          onDelete={onCancelOrder}
          showActions={true}
          userType="client"
        />
      </div>

      {/* Détails de la commande sélectionnée */}
      {selectedOrder && (
        <div className="bg-white rounded-xl shadow-card p-6 mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                Commande #{selectedOrder.id}
              </h3>
              <p className="text-gray-600">
                Passée le {new Date(selectedOrder.date).toLocaleDateString('fr-FR')}
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => downloadInvoice(selectedOrder.id)}
                className="btn-primary flex items-center"
              >
                <FaDownload className="mr-2" />
                Facture
              </button>
              <button
                onClick={() => onReorder(selectedOrder)}
                className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 flex items-center"
              >
                Commander à nouveau
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Produits de la commande */}
            <div className="lg:col-span-2">
              <h4 className="font-bold text-gray-800 mb-4">Articles commandés</h4>
              <div className="space-y-4">
                {selectedOrder.items?.map((item, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg mr-4"></div>
                    <div className="flex-1">
                      <h5 className="font-medium">{item.name}</h5>
                      <p className="text-sm text-gray-500">Quantité: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold tn-price">{formatPrice(item.price)} DT</p>
                      <p className="text-sm text-gray-500 tn-price">
                        Total: {formatPrice(item.price * item.quantity)} DT
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Suivi et informations */}
            <div>
              <h4 className="font-bold text-gray-800 mb-4">Suivi de commande</h4>
              <div className="space-y-4">
                {/* État de la commande */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Statut</span>
                    <span className={`badge ${
                      selectedOrder.status === 'livrée' ? 'badge-success' :
                      selectedOrder.status === 'en attente' ? 'badge-warning' :
                      selectedOrder.status === 'annulée' ? 'badge-danger' : 'badge-info'
                    }`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  
                  {/* Barre de progression */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                      <span>Commandée</span>
                      <span>Expédiée</span>
                      <span>Livrée</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500 transition-all duration-500"
                        style={{ width: 
                          selectedOrder.status === 'livrée' ? '100%' :
                          selectedOrder.status === 'expédiée' ? '66%' :
                          selectedOrder.status === 'en cours' ? '33%' : '0%'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Adresse de livraison */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h5 className="font-medium mb-2 flex items-center">
                    <FaMapMarkerAlt className="mr-2 text-blue-500" />
                    Adresse de livraison
                  </h5>
                  <p className="text-sm text-gray-600">
                   Kalaa Kabira Sousse<br />
                    
                  </p>
                </div>

                {/* Contact */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h5 className="font-medium mb-2 flex items-center">
                    <FaPhone className="mr-2 text-green-500" />
                    Contact
                  </h5>
                  <p className="text-sm text-gray-600">
                    <FaEnvelope className="inline mr-2" />
                    {selectedOrder.email || 'client@example.com'}
                  </p>
                </div>

                {/* Évaluation */}
                {selectedOrder.status === 'livrée' && (
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h5 className="font-medium mb-2">Évaluer la commande</h5>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => rateOrder(selectedOrder.id, star)}
                          className="text-yellow-400 hover:text-yellow-500 mr-1"
                        >
                          <FaStar />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Résumé financier */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-bold text-gray-800 mb-4">Résumé financier</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Sous-total</p>
                <p className="text-xl font-bold tn-price">
                  {formatPrice(extractAmount(selectedOrder.total) * 0.8333)} DT
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">TVA (20%)</p>
                <p className="text-xl font-bold tn-price">
                  {formatPrice(extractAmount(selectedOrder.total) * 0.1667)} DT
                </p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Livraison</p>
                <p className="text-xl font-bold tn-price">
                  {selectedOrder.shipping ? formatPrice(extractAmount(selectedOrder.shipping)) : '0.000'} DT
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total TTC</p>
                <p className="text-2xl font-bold text-blue-600 tn-price">
                  {formatPrice(extractAmount(selectedOrder.total))} DT
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Aide et support */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
        <h3 className="font-bold text-gray-800 mb-4">Besoin d'aide ?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-medium mb-2">Suivi de colis</h4>
            <p className="text-sm text-gray-600">
              Suivez votre commande en temps réel
            </p>
          </div>
          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-medium mb-2">Retours</h4>
            <p className="text-sm text-gray-600">
              30 jours pour retourner vos articles
            </p>
          </div>
          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-medium mb-2">Support client</h4>
            <p className="text-sm text-gray-600">
              Contactez-nous 7j/7
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;