// pages/SupplierDashboard.js - نسخة كاملة
import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import ProductCard from '../components/ProductCard';
import OrderTable from '../components/OrderTable';
import Image from '../components/Image';
import { 
  FaBox, 
  FaShoppingCart, 
  FaDollarSign,
  FaChartLine,
  FaPlus,
  FaSearch,
  FaFilter,
  FaWarehouse,
  FaTruck,
  FaCheck,
  FaExclamationTriangle,
  FaEye,
  FaEdit,
  FaTrash,
  FaDownload,
  FaPrint,
  FaTimes,
  FaBell,
  FaHistory,
  FaUser,
  FaStore,
  FaTags,
  FaPercent,
  FaStar,
  FaShippingFast,
  FaCalendarAlt,
  FaFileInvoiceDollar,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaQrcode,
  FaClipboardCheck,
  FaClock,
  FaFileAlt,
  FaChartBar,
  FaArrowUp,
  FaArrowDown,
  FaShoppingBag,
  FaCheckCircle,
  FaTimesCircle,
  FaUserCircle,
  FaTag,
  FaMoneyBillWave,
  FaCog,
  FaCalendarDay,
  FaCommentDots,
  FaShareAlt,
  FaReply,
  FaBellSlash,
  FaArchive
} from 'react-icons/fa';

const SupplierDashboard = ({ onLogout, userData }) => {
  const [activePage, setActivePage] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showProductModal, setShowProductModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [unreadNotifications, setUnreadNotifications] = useState(5);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'order',
      title: 'Nouvelle commande reçue',
      message: 'Le client Mohamed Ben Ali a passé une commande de 2,450 DT',
      date: '2024-01-22 14:30',
      read: false,
      icon: '📦',
      color: 'blue'
    },
    {
      id: 2,
      type: 'stock',
      title: 'Stock faible',
      message: 'Le produit "Laptop Gaming Pro" est en stock faible (8 unités)',
      date: '2024-01-22 11:15',
      read: false,
      icon: '⚠️',
      color: 'yellow'
    },
    {
      id: 3,
      type: 'payment',
      title: 'Paiement confirmé',
      message: 'Paiement de 5,600 DT confirmé pour la commande #CMD-2024-012',
      date: '2024-01-21 16:45',
      read: true,
      icon: '💰',
      color: 'green'
    },
    {
      id: 4,
      type: 'review',
      title: 'Nouvel avis client',
      message: 'Fatima Ben Ammar a laissé un avis 5 étoiles sur votre produit',
      date: '2024-01-21 09:20',
      read: true,
      icon: '⭐',
      color: 'purple'
    },
    {
      id: 5,
      type: 'shipping',
      title: 'Commande expédiée',
      message: 'La commande #CMD-2024-011 a été expédiée au client',
      date: '2024-01-20 15:30',
      read: false,
      icon: '🚚',
      color: 'orange'
    },
    {
      id: 6,
      type: 'system',
      title: 'Mise à jour système',
      message: 'Nouvelle mise à jour disponible pour votre boutique',
      date: '2024-01-20 08:00',
      read: true,
      icon: '🔄',
      color: 'gray'
    }
  ]);
  
  const [history, setHistory] = useState([
    {
      id: 1,
      type: 'order_created',
      title: 'Commande créée',
      description: 'Nouvelle commande #CMD-2024-015 créée',
      date: '2024-01-22 14:30',
      user: 'Mohamed Ben Ali',
      amount: '2,450.000 DT',
      status: 'completed',
      icon: <FaShoppingBag className="text-blue-500" />
    },
    {
      id: 2,
      type: 'stock_update',
      title: 'Stock mis à jour',
      description: 'Stock du produit "Laptop Gaming Pro" mis à jour',
      date: '2024-01-22 11:15',
      user: 'Système',
      amount: '-8 unités',
      status: 'warning',
      icon: <FaBox className="text-yellow-500" />
    },
    {
      id: 3,
      type: 'payment_received',
      title: 'Paiement reçu',
      description: 'Paiement reçu pour la commande #CMD-2024-012',
      date: '2024-01-21 16:45',
      user: 'Mohamed Ben Ali',
      amount: '5,600.000 DT',
      status: 'success',
      icon: <FaMoneyBillWave className="text-green-500" />
    },
    {
      id: 4,
      type: 'review_added',
      title: 'Avis ajouté',
      description: 'Nouvel avis 5 étoiles ajouté',
      date: '2024-01-21 09:20',
      user: 'Fatima Ben Ammar',
      amount: '⭐️⭐️⭐️⭐️⭐️',
      status: 'info',
      icon: <FaStar className="text-purple-500" />
    },
    {
      id: 5,
      type: 'product_added',
      title: 'Produit ajouté',
      description: 'Nouveau produit "Écran Gaming 32" 4K" ajouté',
      date: '2024-01-20 15:30',
      user: 'Vous',
      amount: '',
      status: 'info',
      icon: <FaPlus className="text-green-500" />
    },
    {
      id: 6,
      type: 'price_update',
      title: 'Prix mis à jour',
      description: 'Prix du produit "Smartphone Galaxy" mis à jour',
      date: '2024-01-20 10:15',
      user: 'Vous',
      amount: '+200 DT',
      status: 'info',
      icon: <FaTag className="text-orange-500" />
    },
    {
      id: 7,
      type: 'order_shipped',
      title: 'Commande expédiée',
      description: 'Commande #CMD-2024-011 expédiée au client',
      date: '2024-01-19 14:20',
      user: 'Système',
      amount: '',
      status: 'success',
      icon: <FaTruck className="text-blue-500" />
    },
    {
      id: 8,
      type: 'return_processed',
      title: 'Retour traité',
      description: 'Retour de produit traité pour la commande #CMD-2024-008',
      date: '2024-01-19 09:30',
      user: 'Service Client',
      amount: '-450 DT',
      status: 'warning',
      icon: <FaReply className="text-red-500" />
    }
  ]);
  
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Laptop Gaming Pro X1',
      price: 3897,
      oldPrice: 4497,
      category: 'Électronique',
      description: 'Ordinateur portable gaming haute performance avec écran 144Hz',
      rating: 4.7,
      reviewCount: 128,
      stock: 45,
      supplier: 'TechCorp',
      status: 'en stock',
      discount: 15,
      isNew: true,
      warranty: '24 mois',
      deliveryTime: '24h',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop',
      sku: 'LP-GAM-X1',
      costPrice: 2550,
      margin: 34.6
    },
    {
      id: 2,
      name: 'Smartphone Galaxy S24 Ultra',
      price: 2997,
      category: 'Téléphonie',
      description: 'Smartphone flagship avec écran Dynamic AMOLED 2X',
      rating: 4.8,
      reviewCount: 256,
      stock: 28,
      supplier: 'Samsung',
      status: 'en stock',
      warranty: '24 mois',
      deliveryTime: '48h',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop',
      sku: 'PH-S24-ULTRA',
      costPrice: 2250,
      margin: 24.9
    },
    {
      id: 3,
      name: 'Casque Audio Premium Pro',
      price: 897,
      oldPrice: 999,
      category: 'Audio',
      description: 'Casque audio haute fidélité avec réduction de bruit active',
      rating: 4.5,
      reviewCount: 89,
      stock: 8,
      supplier: 'AudioPro',
      status: 'limité',
      discount: 10,
      warranty: '24 mois',
      deliveryTime: '24h',
      image: 'https://images.unsplash.com/photo-1585298723685-f5c80b8e1e5e?w=600&h=400&fit=crop',
      sku: 'AU-HD-PRO',
      costPrice: 600,
      margin: 33.1
    },
    {
      id: 4,
      name: 'Tablette Graphique Artist Pro',
      price: 1797,
      category: 'Électronique',
      description: 'Tablette graphique professionnelle pour designers',
      rating: 4.9,
      reviewCount: 67,
      stock: 0,
      supplier: 'CreativeTools',
      status: 'rupture',
      warranty: '36 mois',
      deliveryTime: '72h',
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=400&fit=crop',
      sku: 'TB-GR-ARTIST',
      costPrice: 1200,
      margin: 33.2
    },
    {
      id: 5,
      name: 'Écran Gaming 27" 4K',
      price: 2499,
      category: 'Électronique',
      description: 'Écran gaming 4K 144Hz avec HDR et FreeSync',
      rating: 4.6,
      reviewCount: 178,
      stock: 22,
      supplier: 'TechCorp',
      status: 'en stock',
      isNew: true,
      warranty: '36 mois',
      deliveryTime: '48h',
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=400&fit=crop',
      sku: 'EC-GAM-27-4K',
      costPrice: 1800,
      margin: 28.0
    },
    {
      id: 6,
      name: 'Souris Gaming RGB',
      price: 333,
      category: 'Périphériques',
      description: 'Souris gaming avec capteur 16000 DPI et éclairage RGB',
      rating: 4.3,
      reviewCount: 234,
      stock: 65,
      supplier: 'GamingPro',
      status: 'en stock',
      warranty: '24 mois',
      deliveryTime: '24h',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=400&fit=crop',
      sku: 'SO-GAM-RGB',
      costPrice: 200,
      margin: 39.9
    }
  ]);
  
  const [orders, setOrders] = useState([
    { 
      id: 'CMD-2024-001',
      client: 'Mohamed Ben Ali', 
      email: 'mohamed.benali@email.com', 
      phone: '+216 12 345 678',
      address: 'Tunis, Tunisie',
      date: '2024-01-15',
      deliveryDate: '2024-01-25',
      total: '7,200.000 DT',
      subtotal: '6,000.000 DT',
      shipping: '29.970 DT',
      tax: '1,170.030 DT',
      quantity: 2,
      items: [
        { product: 'Laptop Gaming Pro X1', sku: 'LP-GAM-X1', price: '3,897.000 DT', quantity: 1, total: '3,897.000 DT' },
        { product: 'Casque Audio Premium Pro', sku: 'AU-HD-PRO', price: '897.000 DT', quantity: 1, total: '897.000 DT' }
      ],
      status: 'en cours',
      paymentStatus: 'Payée',
      paymentMethod: 'Carte Bancaire',
      shippingMethod: 'Express 24h',
      notes: 'Livrer entre 14h et 18h',
      trackingNumber: 'TRK-789456123',
      supplier: 'TechCorp'
    },
    { 
      id: 'CMD-2024-002',
      client: 'Fatima Trabelsi', 
      email: 'fatima.trabelsi@email.com', 
      phone: '+216 23 456 789',
      address: 'Sousse, Tunisie',
      date: '2024-01-18',
      deliveryDate: '2024-01-28',
      total: '58,275.000 DT',
      subtotal: '48,562.500 DT',
      shipping: '0.000 DT',
      tax: '9,712.500 DT',
      quantity: 25,
      items: [
        { product: 'Smartphone Galaxy S24 Ultra', sku: 'PH-S24-ULTRA', price: '2,331.000 DT', quantity: 25, total: '58,275.000 DT' }
      ],
      status: 'en transit',
      paymentStatus: 'Payée',
      paymentMethod: 'Virement Bancaire',
      shippingMethod: 'Standard 48h',
      notes: '',
      trackingNumber: 'TRK-123456789',
      supplier: 'Samsung'
    },
    { 
      id: 'CMD-2024-003',
      client: 'Khalil Gharbi', 
      email: 'khalil.gharbi@email.com', 
      phone: '+216 34 567 890',
      address: 'Sfax, Tunisie',
      date: '2024-01-10',
      deliveryDate: '2024-01-20',
      total: '24,975.000 DT',
      subtotal: '20,812.500 DT',
      shipping: '0.000 DT',
      tax: '4,162.500 DT',
      quantity: 50,
      items: [
        { product: 'Casque Audio Premium Pro', sku: 'AU-HD-PRO', price: '499.500 DT', quantity: 50, total: '24,975.000 DT' }
      ],
      status: 'livrée',
      paymentStatus: 'Payée',
      paymentMethod: 'PayPal',
      shippingMethod: 'Standard 48h',
      notes: 'Déjà livrée et installée',
      trackingNumber: 'TRK-987654321',
      supplier: 'AudioPro'
    },
    { 
      id: 'CMD-2024-004',
      client: 'Leila Bouazizi', 
      email: 'leila.bouazizi@email.com', 
      phone: '+216 45 678 901',
      address: 'Bizerte, Tunisie',
      date: '2024-01-05',
      deliveryDate: '2024-01-30',
      total: '14,985.000 DT',
      subtotal: '12,487.500 DT',
      shipping: '49.950 DT',
      tax: '2,447.550 DT',
      quantity: 15,
      items: [
        { product: 'Tablette Graphique Artist Pro', sku: 'TB-GR-ARTIST', price: '999.000 DT', quantity: 15, total: '14,985.000 DT' }
      ],
      status: 'en attente',
      paymentStatus: 'En attente',
      paymentMethod: 'Carte Bancaire',
      shippingMethod: 'Économique 5-7 jours',
      notes: 'Attente confirmation de paiement',
      trackingNumber: '',
      supplier: 'CreativeTools'
    }
  ]);

  // احصائيات
  const calculateStats = () => {
    const totalProducts = products.length;
    const lowStockProducts = products.filter(p => p.stock < 10 && p.stock > 0).length;
    const outOfStockProducts = products.filter(p => p.stock === 0).length;
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'en attente').length;
    const completedOrders = orders.filter(o => o.status === 'livrée').length;
    
    const totalRevenue = orders.reduce((sum, order) => {
      const amount = parseFloat(order.total.replace(' DT', '').replace(',', ''));
      return sum + (isNaN(amount) ? 0 : amount);
    }, 0);
    
    const totalStockValue = products.reduce((sum, product) => {
      return sum + (product.stock * (product.costPrice || product.price * 0.7));
    }, 0);
    
    const averageMargin = products.length > 0 
      ? products.reduce((sum, p) => sum + (p.margin || 0), 0) / products.length 
      : 0;

    return {
      totalProducts,
      lowStockProducts,
      outOfStockProducts,
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue,
      totalStockValue,
      averageMargin
    };
  };

  const stats = calculateStats();
  
  // تنسيق السعر
  const formatPrice = (price) => {
    if (typeof price === 'string') {
      return price;
    }
    return price.toLocaleString('fr-TN', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    }) + ' DT';
  };

  // Gestion des notifications
  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
    setUnreadNotifications(0);
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadNotifications(0);
  };

  // Mettre à jour le nombre de notifications non lues
  useEffect(() => {
    const unread = notifications.filter(notif => !notif.read).length;
    setUnreadNotifications(unread);
  }, [notifications]);

  // Filtrage des historiques
  const [historyFilter, setHistoryFilter] = useState('all');
  const filteredHistory = history.filter(item => {
    if (historyFilter === 'all') return true;
    return item.type.includes(historyFilter);
  });

  // عرض لوحة التحكم
  const renderDashboard = () => (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Tableau de Bord Fournisseur</h1>
          <p className="text-gray-600">Surveillez vos performances commerciales</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="btn-primary flex items-center">
            <FaPlus className="mr-2" />
            Rapport
          </button>
        </div>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Produits" 
          value={stats.totalProducts} 
          icon={<FaBox />} 
          color="blue"
          trend="+12%"
          subtitle={`${stats.outOfStockProducts} en rupture`}
        />
        <DashboardCard 
          title="Commandes" 
          value={stats.totalOrders} 
          icon={<FaShoppingCart />} 
          color="green"
          trend="+8%"
          subtitle={`${stats.pendingOrders} en attente`}
        />
        <DashboardCard 
          title="Revenu Total" 
          value={formatPrice(stats.totalRevenue)} 
          icon={<FaDollarSign />} 
          color="purple"
          trend="+15%"
          subtitle={`${stats.completedOrders} livrées`}
        />
        <DashboardCard 
          title="Marge Moyenne" 
          value={`${stats.averageMargin.toFixed(1)}%`} 
          icon={<FaPercent />} 
          color="orange"
          trend="+2.5%"
          subtitle="Performance"
        />
      </div>

      {/* Statistiques détaillées */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-card p-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center">
            <FaWarehouse className="mr-2 text-blue-500" />
            État du Stock
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">En stock</span>
              <span className="font-bold">{stats.totalProducts - stats.lowStockProducts - stats.outOfStockProducts}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Stock faible</span>
              <span className="font-bold text-yellow-600">{stats.lowStockProducts}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Rupture</span>
              <span className="font-bold text-red-600">{stats.outOfStockProducts}</span>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between">
                <span className="text-gray-600">Valeur du stock</span>
                <span className="font-bold tn-price">{formatPrice(stats.totalStockValue)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center">
            <FaTruck className="mr-2 text-green-500" />
            Commandes Récentes
          </h3>
          <div className="space-y-3">
            {orders.slice(0, 3).map(order => (
              <div key={order.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium">#{order.id}</span>
                  <span className={`badge ${
                    order.status === 'livrée' ? 'badge-success' : 
                    order.status === 'en cours' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{order.client}</span>
                  <span className="font-bold tn-price">{order.total}</span>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => setActivePage('orders')}
            className="w-full mt-4 text-center text-blue-600 hover:text-blue-800 font-medium"
          >
            Voir toutes les commandes →
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center">
            <FaChartLine className="mr-2 text-purple-500" />
            Performances
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Taux de conversion</span>
                <span className="text-sm font-bold text-green-600">4.8%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '48%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Satisfaction clients</span>
                <span className="text-sm font-bold text-yellow-600">4.5/5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Taux de retour</span>
                <span className="text-sm font-bold text-red-600">2.3%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '23%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Produits à réapprovisionner */}
      {stats.lowStockProducts > 0 && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800 flex items-center">
              <FaExclamationTriangle className="mr-2 text-yellow-500" />
              Produits à réapprovisionner ({stats.lowStockProducts})
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-800">
              Commander →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products
              .filter(p => p.stock < 10 && p.stock > 0)
              .slice(0, 3)
              .map(product => (
                <div key={product.id} className="bg-white p-4 rounded-lg border border-yellow-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{product.name}</h4>
                      <p className="text-sm text-gray-500">SKU: {product.sku}</p>
                    </div>
                    <span className="font-bold text-red-600">{product.stock}</span>
                  </div>
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-500 h-2 rounded-full" 
                        style={{ width: `${(product.stock / 50) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );

  // عرض صفحة المنتجات
  const renderProductsPage = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Mes Produits</h1>
          <p className="text-gray-600">Gérez votre catalogue de produits</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button 
            onClick={() => setShowProductModal(true)}
            className="btn-primary flex items-center"
          >
            <FaPlus className="mr-2" />
            Ajouter Produit
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
            <FaDownload className="mr-2" />
            Exporter
          </button>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Toutes catégories</option>
            <option value="Électronique">Électronique</option>
            <option value="Téléphonie">Téléphonie</option>
            <option value="Audio">Audio</option>
            <option value="Périphériques">Périphériques</option>
          </select>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
            <FaFilter className="mr-2" />
            Plus de filtres
          </button>
        </div>

        {/* Grille des produits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products
            .filter(product => 
              (selectedCategory === 'all' || product.category === selectedCategory) &&
              (searchTerm === '' || 
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase()))
            )
            .map(product => (
              <div key={product.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className="relative">
                  <Image 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  {product.status === 'rupture' && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                      Rupture
                    </span>
                  )}
                  {product.isNew && (
                    <span className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                      Nouveau
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{product.name}</h3>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="font-bold text-blue-600 tn-price">{formatPrice(product.price)}</span>
                    {product.oldPrice && (
                      <span className="text-sm text-gray-400 line-through ml-2">
                        {formatPrice(product.oldPrice)}
                      </span>
                    )}
                  </div>
                  <span className={`badge ${
                    product.status === 'en stock' ? 'badge-success' :
                    product.status === 'limité' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {product.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mb-4">
                  <div>
                    <FaWarehouse className="inline mr-1" />
                    Stock: {product.stock}
                  </div>
                  <div>
                    <FaPercent className="inline mr-1" />
                    Marge: {product.margin}%
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => console.log('Edit:', product)}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center"
                  >
                    <FaEdit className="mr-2" />
                    Modifier
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
                        setProducts(products.filter(p => p.id !== product.id));
                      }
                    }}
                    className="px-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 flex items-center justify-center"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );

  // عرض صفحة الطلبيات
  const renderOrdersPage = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Commandes Reçues</h1>
          <p className="text-gray-600">Gérez les commandes de vos clients</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button 
            onClick={() => {
              const csv = orders.map(o => 
                `${o.id},${o.client},${o.date},${o.total},${o.status}`
              ).join('\n');
              
              const blob = new Blob([csv], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'commandes.csv';
              a.click();
            }}
            className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center"
          >
            <FaDownload className="mr-2" />
            Exporter
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
            <FaPrint className="mr-2" />
            Imprimer
          </button>
        </div>
      </div>

      {/* Tableau des commandes */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">Commande</th>
                <th className="table-header">Client</th>
                <th className="table-header">Date</th>
                <th className="table-header">Total</th>
                <th className="table-header">Statut</th>
                <th className="table-header">Paiement</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium">{order.id}</div>
                    <div className="text-sm text-gray-500">{order.quantity} articles</div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{order.client}</p>
                      <p className="text-sm text-gray-500">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div>Commande: {new Date(order.date).toLocaleDateString('fr-FR')}</div>
                      <div>Livraison: {new Date(order.deliveryDate).toLocaleDateString('fr-FR')}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold tn-price">{order.total}</td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => {
                        setOrders(orders.map(o => 
                          o.id === order.id ? { ...o, status: e.target.value } : o
                        ));
                      }}
                      className={`text-xs px-3 py-1 rounded-full border ${
                        order.status === 'livrée' ? 'bg-green-100 text-green-800 border-green-200' :
                        order.status === 'en cours' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                        order.status === 'en transit' ? 'bg-purple-100 text-purple-800 border-purple-200' :
                        'bg-yellow-100 text-yellow-800 border-yellow-200'
                      }`}
                    >
                      <option value="en attente">En attente</option>
                      <option value="en cours">En cours</option>
                      <option value="en transit">En transit</option>
                      <option value="livrée">Livrée</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`badge ${
                      order.paymentStatus === 'Payée' ? 'badge-success' :
                      order.paymentStatus === 'Partielle' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowOrderModal(true);
                        }}
                        className="text-blue-600 hover:text-blue-800 p-1"
                        title="Voir détails"
                      >
                        <FaEye />
                      </button>
                      <button
                        onClick={() => console.log('Print:', order)}
                        className="text-gray-600 hover:text-gray-800 p-1"
                        title="Imprimer"
                      >
                        <FaPrint />
                      </button>
                      {order.trackingNumber && (
                        <button
                          className="text-green-600 hover:text-green-800 p-1"
                          title={`Suivi: ${order.trackingNumber}`}
                        >
                          <FaTruck />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // عرض صفحة التاريخ
  const renderHistoryPage = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Historique d'Activité</h1>
          <p className="text-gray-600">Suivez toutes vos activités récentes</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher dans l'historique..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select 
            value={historyFilter}
            onChange={(e) => setHistoryFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous les types</option>
            <option value="order">Commandes</option>
            <option value="stock">Stock</option>
            <option value="payment">Paiements</option>
            <option value="review">Avis</option>
            <option value="product">Produits</option>
          </select>
        </div>
      </div>

      {/* Timeline des activités */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          
          <div className="space-y-6">
            {filteredHistory.map((item, index) => (
              <div key={item.id} className="relative flex items-start space-x-4">
                {/* Timeline dot */}
                <div className={`absolute left-6 w-4 h-4 rounded-full border-4 border-white ${
                  item.status === 'success' ? 'bg-green-500' :
                  item.status === 'warning' ? 'bg-yellow-500' :
                  item.status === 'danger' ? 'bg-red-500' : 'bg-blue-500'
                }`}></div>
                
                {/* Icon */}
                <div className="relative z-10 bg-white p-2 rounded-lg shadow-sm">
                  {item.icon}
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-800">{item.title}</h4>
                      <p className="text-gray-600 mt-1">{item.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">
                        {new Date(item.date).toLocaleString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                      {item.amount && (
                        <div className={`font-bold mt-1 ${
                          item.amount.includes('+') ? 'text-green-600' : 
                          item.amount.includes('-') ? 'text-red-600' : 'text-gray-700'
                        }`}>
                          {item.amount}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* User info */}
                  <div className="flex items-center mt-3">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                      <FaUserCircle className="text-gray-500" size={12} />
                    </div>
                    <span className="text-sm text-gray-500 ml-2">{item.user}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistiques historiques */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h3 className="font-bold text-gray-800 mb-4">Résumé du mois</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Commandes totales</p>
                  <p className="text-2xl font-bold">24</p>
                </div>
                <FaShoppingBag className="text-blue-500 text-xl" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Revenus totaux</p>
                  <p className="text-2xl font-bold tn-price">78,450.000 DT</p>
                </div>
                <FaMoneyBillWave className="text-green-500 text-xl" />
              </div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Produits ajoutés</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
                <FaPlus className="text-purple-500 text-xl" />
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avis reçus</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <FaStar className="text-yellow-500 text-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // عرض صفحة الإشعارات
  const renderNotificationsPage = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Notifications</h1>
          <p className="text-gray-600">
            {unreadNotifications > 0 
              ? `${unreadNotifications} notification${unreadNotifications > 1 ? 's' : ''} non lue${unreadNotifications > 1 ? 's' : ''}`
              : 'Toutes les notifications sont lues'}
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          {unreadNotifications > 0 && (
            <button
              onClick={markAllNotificationsAsRead}
              className="btn-primary flex items-center"
            >
              <FaCheckCircle className="mr-2" />
              Tout marquer comme lu
            </button>
          )}
          <button
            onClick={clearAllNotifications}
            className="border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 flex items-center"
          >
            <FaTimesCircle className="mr-2" />
            Tout supprimer
          </button>
        </div>
      </div>

      {/* Liste des notifications */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        {notifications.length === 0 ? (
          <div className="p-12 text-center">
            <FaBellSlash className="text-4xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800">Aucune notification</h3>
            <p className="text-gray-500 mt-2">Vous n'avez aucune notification pour le moment</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {notifications.map(notification => (
              <div 
                key={notification.id} 
                className={`p-6 hover:bg-gray-50 transition-colors ${!notification.read ? 'bg-blue-50' : ''}`}
              >
                <div className="flex items-start space-x-4">
                  {/* Notification icon */}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${
                    notification.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                    notification.color === 'green' ? 'bg-green-100 text-green-600' :
                    notification.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                    notification.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                    notification.color === 'orange' ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {notification.icon}
                  </div>
                  
                  {/* Notification content */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-gray-800">{notification.title}</h4>
                        <p className="text-gray-600 mt-1">{notification.message}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">
                          {new Date(notification.date).toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                        {!notification.read && (
                          <span className="inline-block mt-1 px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                            Nouveau
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex space-x-3 mt-4">
                      {!notification.read && (
                        <button
                          onClick={() => markNotificationAsRead(notification.id)}
                          className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                        >
                          <FaCheckCircle className="mr-1" />
                          Marquer comme lu
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="text-sm text-red-600 hover:text-red-800 flex items-center"
                      >
                        <FaTrash className="mr-1" />
                        Supprimer
                      </button>
                      {notification.type === 'order' && (
                        <button
                          onClick={() => setActivePage('orders')}
                          className="text-sm text-green-600 hover:text-green-800 flex items-center"
                        >
                          <FaEye className="mr-1" />
                          Voir la commande
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Paramètres des notifications */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <h3 className="font-bold text-gray-800 mb-6">Paramètres des notifications</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-800">Notifications par email</h4>
              <p className="text-sm text-gray-600">Recevoir des notifications par email</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-800">Notifications push</h4>
              <p className="text-sm text-gray-600">Recevoir des notifications push dans le navigateur</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-800">Notifications SMS</h4>
              <p className="text-sm text-gray-600">Recevoir des notifications par SMS</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  // التصيير الرئيسي
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        userType="supplier" 
        onLogout={onLogout} 
        userData={userData}
        activePage={activePage}
        onNavigate={setActivePage}
      />
      
      <div className="ml-64 w-full p-8">
        {activePage === 'dashboard' && renderDashboard()}
        {activePage === 'products' && renderProductsPage()}
        {activePage === 'orders' && renderOrdersPage()}
        {activePage === 'history' && renderHistoryPage()}
        {activePage === 'notifications' && renderNotificationsPage()}
      </div>
    </div>
  );
};

export default SupplierDashboard;