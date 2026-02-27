import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Image from '../components/Image';
import { 
  FaBoxOpen,
  FaTruck,
  FaCheckCircle,
  FaClock,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCreditCard,
  FaEye,
  FaRedo,
  FaPrint,
  FaDownload,
  FaTimes,
  FaCommentDots,
  FaSearch,
  FaFilter,
  FaShoppingCart,
  FaReceipt,
  FaExclamationTriangle,
  FaArrowRight,
  FaArrowLeft,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCamera,
  FaEdit,
  FaShieldAlt,
  FaLock,
  FaSignOutAlt,
  FaStar,
  FaCrown,
  FaWallet,
  FaHistory,
  FaHeart,
  FaShoppingBag,
  FaPercent,
  FaQrcode,
  FaShareAlt,
  FaBell,
  FaChartLine,
  FaUserCircle,
  FaLocationArrow,
  FaTrash,
  FaPlus,
  FaGift,
  FaShippingFast,
  FaHome,
  FaChartBar,
  FaProductHunt,
  FaShoppingBasket,
  FaTag,
  FaFire,
  FaThumbsUp,
  FaEye as FaEyeIcon,
  FaShoppingCart as FaCartIcon,
  FaCreditCard as FaCardIcon,
  FaTachometerAlt,
  FaListUl,
  FaLayerGroup,
  FaUserFriends,
  FaSync,
  FaRandom,
  FaBan,
  FaMinus,
  FaArrowUp,
  FaArrowDown,
  FaInfoCircle
} from 'react-icons/fa';

const ClientDashboard = ({ onLogout, userData }) => {
  const [activePage, setActivePage] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [orderFilter, setOrderFilter] = useState('all');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [products, setProducts] = useState([]);

  // Données des produits
  const productsData = [
    {
      id: 1,
      name: 'Laptop Gaming Elite X1',
      category: 'Informatique',
      price: 3897.000,
      originalPrice: 4599.000,
      discount: 15,
      rating: 4.8,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop',
      brand: 'TechCorp',
      inStock: true,
      stock: 15,
      tags: ['Gaming', 'Nouveau', 'Promo'],
      description: 'Processeur i9 13G, RTX 4070 8Go, 32Go RAM, 1To SSD',
      specifications: {
        processor: 'Intel Core i9 13900H',
        ram: '32Go DDR5',
        storage: '1To SSD NVMe',
        screen: '15.6" QHD 240Hz'
      }
    },
    {
      id: 2,
      name: 'Smartphone Pro Max 14',
      category: 'Téléphonie',
      price: 3299.000,
      originalPrice: 3699.000,
      discount: 11,
      rating: 4.9,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop',
      brand: 'PhoneTech',
      inStock: true,
      stock: 8,
      tags: ['Nouveau', 'Bestseller'],
      description: 'Écran 6.7" OLED, 512Go, Caméra 48MP',
      specifications: {
        screen: '6.7" Super Retina XDR',
        camera: 'Triple 48MP + 12MP + 12MP',
        battery: '4323 mAh',
        os: 'iOS 17'
      }
    },
    {
      id: 3,
      name: 'Casque Audio Spatial 7.1',
      category: 'Audio',
      price: 897.000,
      originalPrice: 1099.000,
      discount: 18,
      rating: 4.6,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1585298723685-f5c80b8e1e5e?w=600&h=400&fit=crop',
      brand: 'AudioPro',
      inStock: true,
      stock: 25,
      tags: ['Audio', 'Gaming'],
      description: 'Casque gaming 7.1, RGB, Micro détachable',
      specifications: {
        type: 'Over-ear',
        connectivity: 'USB + 3.5mm',
        battery: '20h',
        microphone: 'Détachable'
      }
    },
    {
      id: 4,
      name: 'Écran Gaming Curved 32"',
      category: 'Informatique',
      price: 2499.000,
      originalPrice: 2899.000,
      discount: 14,
      rating: 4.7,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=400&fit=crop',
      brand: 'DisplayTech',
      inStock: true,
      stock: 12,
      tags: ['Gaming', 'Curved'],
      description: 'QHD 165Hz, 1ms, HDR400, AMD FreeSync',
      specifications: {
        size: '32"',
        resolution: '2560x1440 QHD',
        refreshRate: '165Hz',
        panel: 'VA Curved'
      }
    },
    {
      id: 5,
      name: 'Tablette Graphique Pro',
      category: 'Informatique',
      price: 1599.000,
      originalPrice: 1899.000,
      discount: 16,
      rating: 4.5,
      reviews: 45,
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop',
      brand: 'CreativePro',
      inStock: false,
      stock: 0,
      tags: ['Pro', 'Design'],
      description: 'Tablette graphique 10" avec stylet',
      specifications: {
        size: '10"',
        pressure: '8192 niveaux',
        resolution: '5080 LPI',
        connectivity: 'USB-C'
      }
    },
    {
      id: 6,
      name: 'Souris Gaming Ultralight',
      category: 'Accessoires',
      price: 333.000,
      originalPrice: 399.000,
      discount: 17,
      rating: 4.4,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=400&fit=crop',
      brand: 'GamingGear',
      inStock: true,
      stock: 30,
      tags: ['Gaming', 'Lightweight'],
      description: '52g, 25K DPI, RGB, 70h batterie',
      specifications: {
        weight: '52g',
        dpi: '25000',
        battery: '70 heures',
        switches: 'Optiques'
      }
    },
    {
      id: 7,
      name: 'Clavier Mécanique RGB Pro',
      category: 'Accessoires',
      price: 599.970,
      originalPrice: 699.000,
      discount: 14,
      rating: 4.8,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=400&fit=crop',
      brand: 'KeyboardPro',
      inStock: true,
      stock: 18,
      tags: ['Mécanique', 'RGB'],
      description: 'Switches mécaniques, RGB per-key',
      specifications: {
        switches: 'Cherry MX Red',
        layout: '100%',
        lighting: 'RGB 16.8M couleurs',
        connectivity: 'USB'
      }
    },
    {
      id: 8,
      name: 'Enceinte Bluetooth Portable',
      category: 'Audio',
      price: 299.000,
      originalPrice: 399.000,
      discount: 25,
      rating: 4.3,
      reviews: 210,
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=400&fit=crop',
      brand: 'SoundPro',
      inStock: true,
      stock: 40,
      tags: ['Portable', 'Bluetooth'],
      description: '30W, 24h batterie, IPX7, Bluetooth 5.3',
      specifications: {
        power: '30W RMS',
        battery: '24 heures',
        waterproof: 'IPX7',
        bluetooth: '5.3'
      }
    }
  ];

  // Données des commandes
  const [userOrders, setUserOrders] = useState([
    { 
      id: 'CMD-2024-015',
      client: 'Methnani Abedesslem', 
      email: 'abdesslem.methnani@email.com', 
      date: '2024-01-22',
      deliveryDate: '2024-01-25',
      total: '7,194.000 DT',
      status: 'en cours',
      paymentStatus: 'Payée',
      items: 3,
      itemsDetails: [
        { 
          id: 1, 
          name: 'Laptop Gaming Elite X1', 
          price: 3897.000, 
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
          status: 'En préparation'
        },
        { 
          id: 3, 
          name: 'Casque Audio Spatial 7.1', 
          price: 897.000, 
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1585298723685-f5c80b8e1e5e?w=400&h=300&fit=crop',
          status: 'Prêt'
        },
        { 
          id: 6, 
          name: 'Souris Gaming Ultralight', 
          price: 333.000, 
          quantity: 2,
          image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop',
          status: 'Expédié'
        }
      ],
      trackingNumber: 'TRK-789456123TN',
      shippingAddress: '12 Rue Habib Bourguiba, Kalaa Kabira, 4031 Sousse, Tunisie',
      paymentMethod: 'Carte bancaire',
      deliveryMethod: 'Express 24h',
      estimatedDelivery: '25 Jan 2024',
      supplier: 'TechCorp Tunisie',
      supplierLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop'
    },
    { 
      id: 'CMD-2024-014',
      client: 'Methnani Abedesslem', 
      email: 'abdesslem.methnani@email.com', 
      date: '2024-01-18',
      deliveryDate: '2024-01-20',
      total: '3,897.000 DT',
      status: 'livrée',
      paymentStatus: 'Payée',
      items: 1,
      itemsDetails: [
        { 
          id: 1, 
          name: 'Laptop Gaming Elite X1', 
          price: 3897.000, 
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
          status: 'Livré'
        }
      ],
      trackingNumber: 'TRK-123456789TN',
      shippingAddress: '12 Rue Habib Bourguiba, Kalaa Kabira, 4031 Sousse, Tunisie',
      paymentMethod: 'PayPal',
      deliveryMethod: 'Standard',
      estimatedDelivery: '20 Jan 2024',
      supplier: 'TechCorp Tunisie',
      supplierLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop',
      rating: 5,
      review: 'Excellent produit, livraison rapide!'
    },
    { 
      id: 'CMD-2024-013',
      client: 'Methnani Abedesslem', 
      email: 'abdesslem.methnani@email.com', 
      date: '2024-01-15',
      deliveryDate: '2024-01-17',
      total: '1,794.000 DT',
      status: 'livrée',
      paymentStatus: 'Payée',
      items: 2,
      itemsDetails: [
        { 
          id: 4, 
          name: 'Écran Gaming Curved 32"', 
          price: 2499.000, 
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
          status: 'Livré'
        },
        { 
          id: 7, 
          name: 'Clavier Mécanique RGB Pro', 
          price: 599.970, 
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
          status: 'Livré'
        }
      ],
      trackingNumber: 'TRK-987654321TN',
      shippingAddress: '12 Rue Habib Bourguiba, Kalaa Kabira, 4031 Sousse, Tunisie',
      paymentMethod: 'Carte bancaire',
      deliveryMethod: 'Express',
      estimatedDelivery: '17 Jan 2024',
      supplier: 'GamingPro',
      supplierLogo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      rating: 4,
      review: 'Très satisfait du produit'
    },
    { 
      id: 'CMD-2024-012',
      client: 'Methnani Abedesslem', 
      email: 'abdesslem.methnani@email.com', 
      date: '2024-01-10',
      deliveryDate: '2024-01-15',
      total: '899.000 DT',
      status: 'annulée',
      paymentStatus: 'Remboursée',
      items: 1,
      itemsDetails: [
        { 
          id: 3, 
          name: 'Casque Audio Spatial 7.1', 
          price: 899.000, 
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1585298723685-f5c80b8e1e5e?w=400&h=300&fit=crop',
          status: 'Annulé'
        }
      ],
      trackingNumber: '',
      shippingAddress: '12 Rue Habib Bourguiba, Kalaa Kabira, 4031 Sousse, Tunisie',
      paymentMethod: 'Carte bancaire',
      deliveryMethod: 'Standard',
      estimatedDelivery: '15 Jan 2024',
      supplier: 'AudioPro',
      supplierLogo: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=200&h=200&fit=crop',
      cancellationReason: 'Changement d\'avis'
    }
  ]);

  // Données du profil
  const [userProfile, setUserProfile] = useState({
    name: 'Methnani Abedesslem',
    email: 'abdesslem.methnani@email.com',
    phone: '+216 54 982 511',
    address: '12 Rue Habib Bourguiba, Kalaa Kabira, 4031 Sousse, Tunisie',
    bio: 'Passionné de technologie et gaming. Client fidèle chez Kartona depuis 2023.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop',
    joinDate: '2023-05-15',
    loyaltyPoints: 1245,
    membership: 'Gold',
    membershipIcon: '👑',
    notifications: true,
    newsletter: true,
    twoFactor: false,
    defaultPayment: 'Carte bancaire',
    preferredCategory: 'Électronique',
    orderHistory: 12,
    totalSpent: '23,825.130 DT',
    addresses: [
      {
        id: 1,
        type: 'Domicile',
        address: '12 Rue Habib Bourguiba, Kalaa Kabira, 4031 Sousse',
        isDefault: true
      },
      {
        id: 2,
        type: 'Bureau',
        address: '45 Avenue Habib Thameur, Centre Ville, 4000 Sousse',
        isDefault: false
      }
    ],
    paymentMethods: [
      {
        id: 1,
        type: 'Carte bancaire',
        number: '**** **** **** 1234',
        expiry: '12/25',
        isDefault: true
      },
      {
        id: 2,
        type: 'PayPal',
        email: 'abdesslem.methnani@email.com',
        isDefault: false
      }
    ]
  });

  // Statistiques dashboard
  const [dashboardStats, setDashboardStats] = useState({
    totalSpent: 23825.13,
    monthlySpending: 3245.50,
    averageOrder: 1985.43,
    favoriteCategory: 'Électronique',
    ordersThisMonth: 3,
    savings: 1250.87,
    wishlistItems: 5,
    cartValue: 0
  });

  // Initialisation
  useEffect(() => {
    setProducts(productsData);
  }, []);

  // ============ FONCTIONS UTILITAIRES ============
  const formatPrice = (price) => {
    return price.toLocaleString('fr-TN', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    }) + ' DT';
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.id === product.id)) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const calculateCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateCartDiscount = () => {
    return cart.reduce((total, item) => {
      const discount = item.originalPrice - item.price;
      return total + (discount * item.quantity);
    }, 0);
  };

  // ============ PAGE TABLEAU DE BORD ============
  const renderDashboardPage = () => (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Tableau de bord</h1>
          <p className="text-gray-600">Bienvenue, {userProfile.name} ! Voici vos statistiques</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            <FaChartBar />
            <span>Exporter rapport</span>
          </button>
        </div>
      </div>

      {/* Cartes statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Dépense totale</p>
              <p className="text-2xl font-bold">{formatPrice(dashboardStats.totalSpent)}</p>
              <div className="flex items-center mt-2">
                <FaArrowUp className="text-green-300 mr-1" />
                <span className="text-sm">12% ce mois</span>
              </div>
            </div>
            <FaWallet className="text-3xl opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Commandes ce mois</p>
              <p className="text-2xl font-bold">{dashboardStats.ordersThisMonth}</p>
              <div className="flex items-center mt-2">
                <FaArrowUp className="text-green-300 mr-1" />
                <span className="text-sm">3 nouvelles</span>
              </div>
            </div>
            <FaShoppingBag className="text-3xl opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Économies totales</p>
              <p className="text-2xl font-bold">{formatPrice(dashboardStats.savings)}</p>
              <div className="flex items-center mt-2">
                <FaPercent className="text-yellow-300 mr-1" />
                <span className="text-sm">15% en moyenne</span>
              </div>
            </div>
            <FaTag className="text-3xl opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Wishlist</p>
              <p className="text-2xl font-bold">{wishlist.length}</p>
              <div className="flex items-center mt-2">
                <FaHeart className="text-red-300 mr-1" />
                <span className="text-sm">Produits favoris</span>
              </div>
            </div>
            <FaHeart className="text-3xl opacity-80" />
          </div>
        </div>
      </div>

      {/* Graphiques et tendances */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Dépenses mensuelles */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Dépenses mensuelles</h3>
            <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm">
              <option>6 derniers mois</option>
              <option>Cette année</option>
            </select>
          </div>
          <div className="h-64 flex items-end space-x-4">
            {[3200, 2800, 3500, 4000, 3245, 3800].map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-600 rounded-t-lg"
                  style={{ height: `${(value / 5000) * 100}%` }}
                ></div>
                <div className="text-xs text-gray-500 mt-2">
                  {['Oct', 'Nov', 'Déc', 'Jan', 'Fév', 'Mar'][index]}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                <span className="text-sm text-gray-600">Dépenses</span>
              </div>
              <div className="text-lg font-bold tn-price">
                {formatPrice(dashboardStats.monthlySpending)}
              </div>
            </div>
          </div>
        </div>

        {/* Catégories préférées */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Catégories préférées</h3>
          <div className="space-y-4">
            {[
              { category: 'Électronique', percentage: 45, color: 'bg-blue-500' },
              { category: 'Téléphonie', percentage: 25, color: 'bg-green-500' },
              { category: 'Audio', percentage: 15, color: 'bg-purple-500' },
              { category: 'Accessoires', percentage: 10, color: 'bg-yellow-500' },
              { category: 'Autres', percentage: 5, color: 'bg-gray-500' }
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">{item.category}</span>
                  <span className="text-sm text-gray-600">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${item.color} h-2 rounded-full`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dernières commandes et produits populaires */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Dernières commandes */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Dernières commandes</h3>
            <button
              onClick={() => setActivePage('orders')}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Voir tout →
            </button>
          </div>
          <div className="space-y-4">
            {userOrders.slice(0, 3).map(order => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                    #{order.id.split('-')[2]}
                  </div>
                  <div>
                    <div className="font-medium">{order.id}</div>
                    <div className="text-sm text-gray-500">{order.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold tn-price">{order.total}</div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'livrée' ? 'bg-green-100 text-green-800' :
                    order.status === 'en cours' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Produits recommandés */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Pour vous</h3>
            <button
              onClick={() => setActivePage('products')}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Voir plus →
            </button>
          </div>
          <div className="space-y-4">
            {products.slice(0, 3).map(product => (
              <div key={product.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{product.name}</div>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="font-bold tn-price">{formatPrice(product.price)}</div>
                    {product.discount > 0 && (
                      <div className="text-sm text-gray-500 line-through">
                        {formatPrice(product.originalPrice)}
                      </div>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <FaCartIcon />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Statistiques avancées */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Statistiques détaillées</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              {dashboardStats.averageOrder.toLocaleString('fr-TN')} DT
            </div>
            <div className="text-sm text-gray-600 mt-2">Panier moyen</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {userOrders.filter(o => o.status === 'livrée').length}
            </div>
            <div className="text-sm text-gray-600 mt-2">Commandes livrées</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">
              {Math.round((dashboardStats.savings / dashboardStats.totalSpent) * 100)}%
            </div>
            <div className="text-sm text-gray-600 mt-2">Taux d'économie</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">
              {cart.length}
            </div>
            <div className="text-sm text-gray-600 mt-2">Articles en panier</div>
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Actions rapides</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => setActivePage('products')}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
            <FaShoppingBag className="text-3xl text-blue-600 mb-3" />
            <span className="font-medium">Parcourir les produits</span>
          </button>
          <button
            onClick={() => setActivePage('cart')}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
            <FaShoppingCart className="text-3xl text-green-600 mb-3" />
            <span className="font-medium">Voir mon panier ({cart.length})</span>
          </button>
          <button
            onClick={() => setActivePage('orders')}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
            <FaBoxOpen className="text-3xl text-purple-600 mb-3" />
            <span className="font-medium">Suivre commandes</span>
          </button>
          <button
            onClick={() => setActivePage('profile')}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow flex flex-col items-center"
          >
            <FaUserCircle className="text-3xl text-orange-600 mb-3" />
            <span className="font-medium">Mon profil</span>
          </button>
        </div>
      </div>
    </div>
  );

  // ============ PAGE PRODUITS ============
  const renderProductsPage = () => (
    <div className="space-y-8">
      {/* En-tête avec bannière */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <Image
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop"
          alt="Nos Produits"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-blue-900/80 flex items-center">
          <div className="p-8 text-white">
            <h1 className="text-4xl font-bold mb-2 flex items-center">
              <FaShoppingBag className="mr-3" />
              Notre Catalogue
            </h1>
            <p className="text-xl opacity-90">
              Découvrez nos produits high-tech aux meilleurs prix
            </p>
          </div>
          <div className="absolute right-8">
            <FaProductHunt className="text-8xl opacity-20" />
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <select className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option>Toutes catégories</option>
              <option>Informatique</option>
              <option>Téléphonie</option>
              <option>Audio</option>
              <option>Accessoires</option>
            </select>
            <select className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option>Trier par</option>
              <option>Prix croissant</option>
              <option>Prix décroissant</option>
              <option>Meilleures notes</option>
              <option>Promotions</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
              <FaFilter />
              <span>Filtrer</span>
            </button>
          </div>
        </div>

        {/* Catégories rapides */}
        <div className="flex space-x-4 mb-8 overflow-x-auto pb-4">
          {['Tous', 'Promotions', 'Nouveautés', 'Informatique', 'Téléphonie', 'Audio', 'Bestsellers'].map((cat, idx) => (
            <button
              key={idx}
              className={`px-6 py-3 rounded-xl whitespace-nowrap ${
                idx === 0
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
              {cat === 'Promotions' && <FaFire className="inline ml-2 text-orange-500" />}
            </button>
          ))}
        </div>

        {/* Grille des produits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group">
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
                {product.discount > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{product.discount}%
                  </span>
                )}
                {product.tags.includes('Nouveau') && (
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    Nouveau
                  </span>
                )}
              </div>

              {/* Bouton favori */}
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100"
              >
                <FaHeart
                  className={
                    wishlist.find(item => item.id === product.id)
                      ? 'text-red-500 fill-current'
                      : 'text-gray-400'
                  }
                />
              </button>

              {/* Image produit */}
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">Rupture de stock</span>
                  </div>
                )}
              </div>

              {/* Détails produit */}
              <div className="p-5">
                <div className="mb-2">
                  <span className="text-sm text-gray-500">{product.category}</span>
                  <h3 className="font-bold text-gray-800 text-lg line-clamp-1">{product.name}</h3>
                </div>

                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}
                        size={14}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                {/* Prix */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-bold text-xl tn-price">{formatPrice(product.price)}</div>
                    {product.discount > 0 && (
                      <div className="text-sm text-gray-500 line-through">
                        {formatPrice(product.originalPrice)}
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-gray-500">
                    Stock: <span className="font-semibold">{product.stock}</span>
                  </div>
                </div>

                {/* Boutons d'action */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => addToCart(product)}
                    disabled={!product.inStock}
                    className={`flex-1 py-3 rounded-xl font-medium flex items-center justify-center space-x-2 ${
                      product.inStock
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <FaCartIcon />
                    <span>{product.inStock ? 'Ajouter au panier' : 'Rupture'}</span>
                  </button>
                  <button
                    onClick={() => {
                      // Fonctionnalité de vue rapide
                      console.log('Vue rapide', product);
                    }}
                    className="px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50"
                  >
                    <FaEyeIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8">
          <div className="flex space-x-2">
            <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100">
              1
            </button>
            <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100">
              2
            </button>
            <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100">
              3
            </button>
            <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100">
              ...
            </button>
          </div>
        </div>
      </div>

      {/* Bandeau promotions */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">🎉 Promotions spéciales</h3>
            <p>Jusqu'à 30% de réduction sur les produits sélectionnés</p>
          </div>
          <button className="mt-4 md:mt-0 px-8 py-3 bg-white text-orange-600 rounded-xl font-bold hover:bg-gray-100">
            Voir les offres
          </button>
        </div>
      </div>
    </div>
  );

  // ============ PAGE PANIER ============
  const renderCartPage = () => {
    const cartTotal = calculateCartTotal();
    const cartDiscount = calculateCartDiscount();
    const shippingCost = cart.length > 0 ? 15.000 : 0;
    const finalTotal = cartTotal + shippingCost - (userProfile.loyaltyPoints / 100);

    return (
      <div className="space-y-8">
        {/* En-tête */}
        <div className="relative rounded-2xl overflow-hidden mb-8">
          <Image
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=400&fit=crop"
            alt="Mon Panier"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-teal-900/80 flex items-center">
            <div className="p-8 text-white">
              <h1 className="text-4xl font-bold mb-2 flex items-center">
                <FaShoppingCart className="mr-3" />
                Mon Panier
              </h1>
              <p className="text-xl opacity-90">
                {cart.length} article{cart.length > 1 ? 's' : ''} - {formatPrice(cartTotal)}
              </p>
            </div>
            <div className="absolute right-8">
              <FaShoppingBasket className="text-8xl opacity-20" />
            </div>
          </div>
        </div>

        {cart.length === 0 ? (
          /* Panier vide */
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-40 h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaShoppingCart className="text-6xl text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Votre panier est vide</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Ajoutez des produits à votre panier pour commencer vos achats
            </p>
            <button
              onClick={() => setActivePage('products')}
              className="btn-primary px-8 py-3 text-lg"
            >
              <FaShoppingBag className="mr-2" />
              Parcourir les produits
            </button>
          </div>
        ) : (
          /* Panier avec articles */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Liste des articles */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Articles dans le panier</h2>
                
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex flex-col sm:flex-row border border-gray-200 rounded-2xl p-4 hover:bg-gray-50">
                      {/* Image */}
                      <div className="sm:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Détails */}
                      <div className="sm:ml-6 flex-1 mt-4 sm:mt-0">
                        <div className="flex justify-between">
                          <div>
                            <h3 className="font-bold text-gray-800 text-lg">{item.name}</h3>
                            <div className="flex items-center space-x-4 mt-2">
                              <span className="text-sm text-gray-600">{item.brand}</span>
                              <span className="text-sm text-gray-600">{item.category}</span>
                              {item.inStock ? (
                                <span className="text-sm text-green-600">✓ En stock</span>
                              ) : (
                                <span className="text-sm text-red-600">✗ Rupture</span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold tn-price text-xl">
                              {formatPrice(item.price * item.quantity)}
                            </div>
                            <div className="text-sm text-gray-500">
                              Unité: {formatPrice(item.price)}
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between mt-6">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                            >
                              <FaMinus />
                            </button>
                            <span className="text-xl font-bold w-12 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                            >
                              <FaPlus />
                            </button>
                          </div>
                          <div className="flex space-x-3">
                            <button
                              onClick={() => toggleWishlist(item)}
                              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50"
                            >
                              <FaHeart
                                className={
                                  wishlist.find(w => w.id === item.id)
                                    ? 'text-red-500 fill-current'
                                    : 'text-gray-500'
                                }
                              />
                              <span>Favoris</span>
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="flex items-center space-x-2 px-4 py-2 border border-red-300 text-red-600 rounded-xl hover:bg-red-50"
                            >
                              <FaTrash />
                              <span>Supprimer</span>
                            </button>
                          </div>
                        </div>

                        {/* Promotion */}
                        {item.discount > 0 && (
                          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <FaTag className="text-green-600 mr-2" />
                                <span className="text-green-800">
                                  Économisez {formatPrice((item.originalPrice - item.price) * item.quantity)} ({item.discount}%)
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions du panier */}
                <div className="flex flex-wrap gap-3 mt-8 pt-8 border-t border-gray-200">
                  <button
                    onClick={() => setActivePage('products')}
                    className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 flex items-center"
                  >
                    <FaArrowLeft className="mr-2" />
                    Continuer les achats
                  </button>
                  <button
                    onClick={() => setCart([])}
                    className="px-6 py-3 border border-red-300 text-red-600 rounded-xl hover:bg-red-50 flex items-center"
                  >
                    <FaTrash className="mr-2" />
                    Vider le panier
                  </button>
                  <button className="px-6 py-3 border border-blue-300 text-blue-600 rounded-xl hover:bg-blue-50 flex items-center ml-auto">
                    <FaSync className="mr-2" />
                    Actualiser le panier
                  </button>
                </div>
              </div>

              {/* Suggestions */}
              {cart.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Produits fréquemment achetés ensemble</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products
                      .filter(p => !cart.find(item => item.id === p.id))
                      .slice(0, 3)
                      .map(product => (
                        <div key={product.id} className="border border-gray-200 rounded-xl p-4">
                          <div className="flex items-start space-x-3">
                            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-800 text-sm line-clamp-2">{product.name}</h4>
                              <div className="font-bold tn-price mt-2">{formatPrice(product.price)}</div>
                              <button
                                onClick={() => addToCart(product)}
                                className="mt-2 text-sm text-blue-600 hover:text-blue-800"
                              >
                                + Ajouter
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* Résumé de la commande */}
            <div className="space-y-6">
              {/* Récapitulatif */}
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Récapitulatif</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sous-total ({cart.length} article{cart.length > 1 ? 's' : ''})</span>
                    <span className="font-bold tn-price">{formatPrice(cartTotal)}</span>
                  </div>
                  
                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Économies</span>
                      <span className="font-bold">-{formatPrice(cartDiscount)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Livraison</span>
                    <span className="font-bold tn-price">
                      {shippingCost === 0 ? 'Gratuite' : formatPrice(shippingCost)}
                    </span>
                  </div>

                  {/* Points fidélité */}
                  <div className="flex justify-between text-yellow-600">
                    <span>Points fidélité ({userProfile.loyaltyPoints} pts)</span>
                    <span className="font-bold">-{formatPrice(userProfile.loyaltyPoints / 100)}</span>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="tn-price text-2xl">{formatPrice(finalTotal)}</span>
                    </div>
                    <div className="text-sm text-gray-500 mt-1">TVA incluse</div>
                  </div>
                </div>

                {/* Code promo */}
                <div className="mt-6">
                  <div className="flex mb-4">
                    <input
                      type="text"
                      placeholder="Code promo"
                      className="flex-1 border border-gray-300 rounded-l-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="px-6 py-3 bg-blue-600 text-white rounded-r-xl hover:bg-blue-700">
                      Appliquer
                    </button>
                  </div>
                </div>

                {/* Bouton commander */}
                <button className="w-full mt-6 bg-gradient-to-r from-green-500 to-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-teal-700">
                  <FaCreditCard className="inline mr-2" />
                  Procéder au paiement
                </button>

                {/* Paiements acceptés */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="text-sm text-gray-600 mb-3">Paiements acceptés</div>
                  <div className="flex space-x-4">
                    <div className="w-12 h-8 bg-blue-100 rounded flex items-center justify-center">💳</div>
                    <div className="w-12 h-8 bg-yellow-100 rounded flex items-center justify-center">📱</div>
                    <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center">🏦</div>
                  </div>
                </div>

                {/* Sécurité */}
                <div className="mt-6 flex items-center text-sm text-gray-600">
                  <FaShieldAlt className="text-green-500 mr-2" />
                  <span>Paiement 100% sécurisé</span>
                </div>
              </div>

              {/* Livraison */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <FaTruck className="mr-2 text-blue-500" />
                  Options de livraison
                </h3>
                <div className="space-y-3">
                  {[
                    { method: 'Standard', price: 'Gratuite', time: '3-5 jours', selected: true },
                    { method: 'Express', price: '15.000 DT', time: '24-48h', selected: false },
                    { method: 'Premium', price: '25.000 DT', time: '24h', selected: false }
                  ].map(option => (
                    <label
                      key={option.method}
                      className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer ${
                        option.selected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="shipping"
                          checked={option.selected}
                          onChange={() => {}}
                          className="mr-3"
                        />
                        <div>
                          <div className="font-medium">{option.method}</div>
                          <div className="text-sm text-gray-600">{option.time}</div>
                        </div>
                      </div>
                      <div className="font-bold tn-price">{option.price}</div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Points fidélité */}
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-xl font-bold">{userProfile.loyaltyPoints} points</div>
                    <div className="text-yellow-100">Disponibles</div>
                  </div>
                  <FaStar className="text-2xl" />
                </div>
                <div className="mb-4">
                  <div className="text-sm mb-2">Utiliser mes points</div>
                  <div className="flex">
                    <input
                      type="number"
                      min="0"
                      max={userProfile.loyaltyPoints}
                      placeholder="Points à utiliser"
                      className="flex-1 rounded-l-xl px-4 py-2 text-gray-800"
                    />
                    <button className="px-4 py-2 bg-white text-yellow-600 rounded-r-xl font-medium">
                      Appliquer
                    </button>
                  </div>
                </div>
                <div className="text-sm">
                  <FaInfoCircle className="inline mr-1" />
                  100 points = 1 DT de réduction
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============ PAGE MES COMMANDES ============
  const renderOrdersPage = () => (
    <div className="space-y-8">
      {/* En-tête avec bannière */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <Image
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=400&fit=crop"
          alt="Mes Commandes"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/80 flex items-center">
          <div className="p-8 text-white">
            <h1 className="text-4xl font-bold mb-2 flex items-center">
              <FaBoxOpen className="mr-3" />
              Mes Commandes
            </h1>
            <p className="text-xl opacity-90">
              Suivez et gérez toutes vos commandes en un seul endroit
            </p>
          </div>
          <div className="absolute right-8">
            <FaTruck className="text-8xl opacity-20" />
          </div>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Commandes Totales</p>
              <p className="text-3xl font-bold">{userOrders.length}</p>
            </div>
            <FaReceipt className="text-2xl opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Livrées</p>
              <p className="text-3xl font-bold">
                {userOrders.filter(o => o.status === 'livrée').length}
              </p>
            </div>
            <FaCheckCircle className="text-2xl opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">En Cours</p>
              <p className="text-3xl font-bold">
                {userOrders.filter(o => o.status === 'en cours').length}
              </p>
            </div>
            <FaClock className="text-2xl opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Dépensé</p>
              <p className="text-3xl font-bold">23.8K DT</p>
            </div>
            <FaWallet className="text-2xl opacity-80" />
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une commande par ID, produit ou fournisseur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={orderFilter}
              onChange={(e) => setOrderFilter(e.target.value)}
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">Toutes les commandes</option>
              <option value="en cours">En cours</option>
              <option value="livrée">Livrées</option>
              <option value="annulée">Annulées</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
              <FaFilter />
              <span>Filtrer</span>
            </button>
          </div>
        </div>

        {/* Liste des commandes */}
        <div className="space-y-6">
          {userOrders
            .filter(order => 
              (orderFilter === 'all' || order.status === orderFilter) &&
              (searchTerm === '' || 
                order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.itemsDetails.some(item => 
                  item.name.toLowerCase().includes(searchTerm.toLowerCase())
                ))
            )
            .map(order => (
              <div key={order.id} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                {/* En-tête de la commande */}
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                        #{order.id.split('-')[2]}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{order.id}</h3>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className={`badge-lg ${
                            order.status === 'livrée' ? 'bg-green-100 text-green-800 border-green-200' :
                            order.status === 'en cours' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                            'bg-red-100 text-red-800 border-red-200'
                          }`}>
                            {order.status === 'en cours' ? '🔄 En cours' : 
                             order.status === 'livrée' ? '✅ Livrée' : '❌ Annulée'}
                          </span>
                          <span className="text-gray-600">
                            <FaCalendarAlt className="inline mr-1" />
                            {order.date}
                          </span>
                          <div className="flex items-center">
                            <Image
                              src={order.supplierLogo}
                              alt={order.supplier}
                              className="w-6 h-6 rounded-full mr-2"
                            />
                            <span className="text-sm text-gray-600">{order.supplier}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 lg:mt-0 text-right">
                      <div className="text-2xl font-bold tn-price">{order.total}</div>
                      <div className="text-sm text-gray-500">{order.items} article{order.items > 1 ? 's' : ''}</div>
                    </div>
                  </div>
                </div>

                {/* Détails de la commande */}
                <div className="p-6">
                  {/* Articles de la commande */}
                  <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <FaShoppingBag className="mr-2 text-blue-500" />
                    Articles commandés
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    {order.itemsDetails.map((item, index) => (
                      <div key={index} className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                        <div className="flex items-start space-x-4">
                          <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h5 className="font-medium text-gray-800">{item.name}</h5>
                            <div className="flex items-center justify-between mt-2">
                              <div>
                                <span className="text-sm text-gray-600">Qté: {item.quantity}</span>
                                <div className="mt-1">
                                  <span className={`text-xs px-2 py-1 rounded-full ${
                                    item.status === 'Livré' ? 'bg-green-100 text-green-800' :
                                    item.status === 'Expédié' ? 'bg-blue-100 text-blue-800' :
                                    'bg-yellow-100 text-yellow-800'
                                  }`}>
                                    {item.status}
                                  </span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-bold tn-price">{formatPrice(item.price * item.quantity)}</div>
                                <div className="text-sm text-gray-500">Unité: {formatPrice(item.price)}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Informations de livraison et paiement */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5">
                      <h5 className="font-bold text-gray-800 mb-3 flex items-center">
                        <FaMapMarkerAlt className="mr-2 text-blue-600" />
                        Livraison
                      </h5>
                      <p className="text-sm text-gray-700">{order.shippingAddress}</p>
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center text-sm">
                          <FaTruck className="mr-2 text-gray-500" />
                          <span>{order.deliveryMethod}</span>
                        </div>
                        <div className="flex items-center text-sm">
                          <FaCalendarAlt className="mr-2 text-gray-500" />
                          <span>Estimation: {order.estimatedDelivery}</span>
                        </div>
                        {order.trackingNumber && (
                          <div className="flex items-center text-sm">
                            <FaQrcode className="mr-2 text-gray-500" />
                            <span className="font-mono">{order.trackingNumber}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5">
                      <h5 className="font-bold text-gray-800 mb-3 flex items-center">
                        <FaCreditCard className="mr-2 text-green-600" />
                        Paiement
                      </h5>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm text-gray-600">Méthode</div>
                          <div className="font-medium">{order.paymentMethod}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Statut</div>
                          <span className={`badge ${
                            order.paymentStatus === 'Payée' ? 'badge-success' : 'badge-warning'
                          }`}>
                            {order.paymentStatus}
                          </span>
                        </div>
                        {order.cancellationReason && (
                          <div className="mt-2">
                            <div className="text-sm text-gray-600">Raison d'annulation</div>
                            <div className="text-sm text-red-600">{order.cancellationReason}</div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5">
                      <h5 className="font-bold text-gray-800 mb-3 flex items-center">
                        <FaStar className="mr-2 text-purple-600" />
                        Avis
                      </h5>
                      {order.rating ? (
                        <div className="space-y-3">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <FaStar
                                key={i}
                                className={i < order.rating ? "text-yellow-400 fill-current" : "text-gray-300"}
                              />
                            ))}
                          </div>
                          {order.review && (
                            <p className="text-sm text-gray-700 italic">"{order.review}"</p>
                          )}
                          <button className="text-sm text-purple-600 hover:text-purple-800 flex items-center">
                            <FaEdit className="mr-1" />
                            Modifier l'avis
                          </button>
                        </div>
                      ) : order.status === 'livrée' ? (
                        <div>
                          <p className="text-sm text-gray-600 mb-3">Donnez votre avis sur cette commande</p>
                          <button className="btn-primary py-2">
                            <FaStar className="mr-2" />
                            Noter la commande
                          </button>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">Avis disponible après livraison</p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-200">
                    {order.status === 'en cours' && order.trackingNumber && (
                      <button className="btn-primary flex items-center">
                        <FaEye className="mr-2" />
                        Suivre le colis
                      </button>
                    )}
                    <button
                      onClick={() => addToCart(order.itemsDetails[0])}
                      className="border border-blue-300 text-blue-600 px-4 py-2 rounded-xl hover:bg-blue-50 flex items-center"
                    >
                      <FaRedo className="mr-2" />
                      Commander à nouveau
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-50 flex items-center">
                      <FaPrint className="mr-2" />
                      Imprimer
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-50 flex items-center">
                      <FaDownload className="mr-2" />
                      Télécharger facture
                    </button>
                    {order.status === 'en cours' && (
                      <button className="border border-red-300 text-red-600 px-4 py-2 rounded-xl hover:bg-red-50 flex items-center ml-auto">
                        <FaTimes className="mr-2" />
                        Annuler la commande
                      </button>
                    )}
                    <button className="border border-green-300 text-green-600 px-4 py-2 rounded-xl hover:bg-green-50 flex items-center">
                      <FaCommentDots className="mr-2" />
                      Contacter le support
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Pas de commandes */}
        {userOrders.filter(order => 
          orderFilter === 'all' || order.status === orderFilter
        ).length === 0 && (
          <div className="text-center py-16">
            <div className="w-40 h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaBoxOpen className="text-6xl text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {orderFilter === 'all' ? 'Aucune commande' : `Aucune commande ${orderFilter}`}
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {orderFilter === 'all' 
                ? 'Vous n\'avez pas encore passé de commande. Découvrez nos produits !'
                : `Vous n'avez pas de commande ${orderFilter} pour le moment.`}
            </p>
            <button
              onClick={() => setActivePage('products')}
              className="btn-primary px-8 py-3 text-lg"
            >
              <FaShoppingCart className="mr-2" />
              Découvrir les produits
            </button>
          </div>
        )}
      </div>

      {/* Timeline des commandes */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <FaHistory className="mr-2 text-blue-500" />
          Timeline des Commandes
        </h3>
        <div className="relative">
          {/* Ligne verticale */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          
          <div className="space-y-8">
            {userOrders.slice(0, 4).map((order, index) => (
              <div key={order.id} className="relative flex items-start">
                {/* Point sur la timeline */}
                <div className={`absolute left-6 w-4 h-4 rounded-full border-4 border-white ${
                  order.status === 'livrée' ? 'bg-green-500' :
                  order.status === 'en cours' ? 'bg-blue-500' :
                  'bg-red-500'
                }`}></div>
                
                {/* Contenu */}
                <div className="ml-12 flex-1">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-gray-800">{order.id}</h4>
                        <div className="flex items-center space-x-3 mt-2">
                          <span className={`badge ${
                            order.status === 'livrée' ? 'badge-success' :
                            order.status === 'en cours' ? 'badge-warning' : 'badge-danger'
                          }`}>
                            {order.status}
                          </span>
                          <span className="text-sm text-gray-600">{order.date}</span>
                          <span className="text-sm font-bold tn-price">{order.total}</span>
                        </div>
                        <div className="mt-3 flex items-center space-x-4">
                          {order.itemsDetails.slice(0, 2).map((item, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <div className="w-10 h-10 rounded overflow-hidden">
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <span className="text-sm text-gray-700">{item.name}</span>
                            </div>
                          ))}
                          {order.items > 2 && (
                            <span className="text-sm text-gray-500">+{order.items - 2} autres</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => console.log('Voir détails', order)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <FaArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ============ PAGE MON PROFIL ============
  const renderProfilePage = () => (
    <div className="space-y-8">
      {/* Bannière profil */}
      <div className="relative rounded-2xl overflow-hidden">
        <Image
          src={userProfile.coverImage}
          alt="Cover"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        {/* Photo profil et informations */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-end space-y-4 md:space-y-0">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-2xl">
                <Image
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-2 right-2 bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition-colors">
                <FaCamera size={16} />
              </button>
            </div>
            
            <div className="md:ml-8 flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{userProfile.name}</h1>
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <FaEnvelope className="mr-2" />
                      {userProfile.email}
                    </span>
                    <span className="flex items-center">
                      <FaPhone className="mr-2" />
                      {userProfile.phone}
                    </span>
                  </div>
                </div>
                <button className="mt-4 md:mt-0 bg-white text-gray-800 px-6 py-2 rounded-xl font-medium hover:bg-gray-100 flex items-center">
                  <FaEdit className="mr-2" />
                  Modifier le profil
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques profil */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Commandes</p>
              <p className="text-3xl font-bold">{userProfile.orderHistory}</p>
            </div>
            <FaShoppingBag className="text-2xl opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Dépensé</p>
              <p className="text-3xl font-bold">{userProfile.totalSpent.split('.')[0]}</p>
            </div>
            <FaWallet className="text-2xl opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Points</p>
              <p className="text-3xl font-bold">{userProfile.loyaltyPoints}</p>
            </div>
            <FaStar className="text-2xl opacity-80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Membre depuis</p>
              <p className="text-3xl font-bold">{new Date(userProfile.joinDate).getFullYear()}</p>
            </div>
            <FaUserCircle className="text-2xl opacity-80" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Informations personnelles */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section informations */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <FaUser className="mr-3 text-blue-500" />
              Informations Personnelles
            </h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                  <div className="flex items-center p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <FaUser className="text-gray-400 mr-3" />
                    <input
                      type="text"
                      value={userProfile.name}
                      onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                      className="flex-1 bg-transparent outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <div className="flex items-center p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <FaEnvelope className="text-gray-400 mr-3" />
                    <input
                      type="email"
                      value={userProfile.email}
                      onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                      className="flex-1 bg-transparent outline-none"
                    />
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <div className="flex items-center p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <FaPhone className="text-gray-400 mr-3" />
                    <input
                      type="tel"
                      value={userProfile.phone}
                      onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                      className="flex-1 bg-transparent outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie préférée</label>
                  <select
                    value={userProfile.preferredCategory}
                    onChange={(e) => setUserProfile({...userProfile, preferredCategory: e.target.value})}
                    className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Électronique</option>
                    <option>Téléphonie</option>
                    <option>Audio</option>
                    <option>Gaming</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                <div className="flex items-center p-3 bg-gray-50 rounded-xl border border-gray-200">
                  <FaMapMarkerAlt className="text-gray-400 mr-3" />
                  <textarea
                    value={userProfile.address}
                    onChange={(e) => setUserProfile({...userProfile, address: e.target.value})}
                    rows="2"
                    className="flex-1 bg-transparent outline-none resize-none"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  value={userProfile.bio}
                  onChange={(e) => setUserProfile({...userProfile, bio: e.target.value})}
                  rows="3"
                  className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              
              <button className="btn-primary w-full py-3">
                Enregistrer les modifications
              </button>
            </div>
          </div>

          {/* Adresses */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <FaMapMarkerAlt className="mr-3 text-green-500" />
                Mes Adresses
              </h2>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                <FaPlus />
                <span>Ajouter</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userProfile.addresses.map(address => (
                <div key={address.id} className={`border rounded-2xl p-5 ${
                  address.isDefault ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">{address.type}</h3>
                      {address.isDefault && (
                        <span className="inline-block mt-1 px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          Par défaut
                        </span>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <FaEdit />
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600">{address.address}</p>
                  {!address.isDefault && (
                    <button className="mt-4 text-sm text-blue-600 hover:text-blue-800">
                      Définir comme adresse par défaut
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Colonne latérale */}
        <div className="space-y-6">
          {/* Badge fidélité */}
          <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-2xl font-bold flex items-center">
                  {userProfile.membershipIcon} {userProfile.membership}
                </div>
                <div className="text-yellow-100">Niveau Fidélité</div>
              </div>
              <FaCrown className="text-3xl" />
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>{userProfile.loyaltyPoints} points</span>
                <span>2000 pour Platinum</span>
              </div>
              <div className="w-full bg-yellow-300/30 rounded-full h-3">
                <div 
                  className="bg-white h-3 rounded-full" 
                  style={{ width: `${(userProfile.loyaltyPoints / 2000) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <div className="space-y-2 mt-4">
              <div className="flex items-center text-sm">
                <FaPercent className="mr-2" />
                <span>15% de réduction sur tous les achats</span>
              </div>
              <div className="flex items-center text-sm">
                <FaShippingFast className="mr-2" />
                <span>Livraison gratuite et prioritaire</span>
              </div>
              <div className="flex items-center text-sm">
                <FaGift className="mr-2" />
                <span>Offres exclusives et cadeaux</span>
              </div>
            </div>
            
            <button className="w-full mt-6 bg-white text-yellow-600 py-3 rounded-xl font-bold hover:bg-gray-100">
              Voir les avantages
            </button>
          </div>

          {/* Sécurité */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <FaShieldAlt className="mr-3 text-green-500" />
              Sécurité du compte
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">Authentification à 2 facteurs</p>
                  <p className="text-sm text-gray-600">Sécurité renforcée</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={userProfile.twoFactor}
                    onChange={(e) => setUserProfile({...userProfile, twoFactor: e.target.checked})}
                    className="sr-only peer" 
                  />
                  <div className="w-12 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-6"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">Notifications email</p>
                  <p className="text-sm text-gray-600">Commandes et promotions</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={userProfile.notifications}
                    onChange={(e) => setUserProfile({...userProfile, notifications: e.target.checked})}
                    className="sr-only peer" 
                  />
                  <div className="w-12 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-6"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">Newsletter</p>
                  <p className="text-sm text-gray-600">Offres exclusives</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={userProfile.newsletter}
                    onChange={(e) => setUserProfile({...userProfile, newsletter: e.target.checked})}
                    className="sr-only peer" 
                  />
                  <div className="w-12 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-6"></div>
                </label>
              </div>
              
              <button className="w-full flex items-center justify-center space-x-2 border border-gray-300 text-gray-700 py-3 rounded-xl hover:bg-gray-50 mt-4">
                <FaLock />
                <span>Changer le mot de passe</span>
              </button>
            </div>
          </div>

          {/* Méthodes de paiement */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800 flex items-center">
                <FaCreditCard className="mr-3 text-purple-500" />
                Paiements
              </h3>
              <button className="text-blue-600 hover:text-blue-800">
                <FaPlus />
              </button>
            </div>
            
            <div className="space-y-4">
              {userProfile.paymentMethods.map(method => (
                <div key={method.id} className={`border rounded-xl p-4 ${
                  method.isDefault ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                        {method.type === 'Carte bancaire' ? '💳' : '📱'}
                      </div>
                      <div>
                        <div className="font-medium">{method.type}</div>
                        <div className="text-sm text-gray-600">
                          {method.number || method.email}
                        </div>
                      </div>
                    </div>
                    {method.isDefault && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        Par défaut
                      </span>
                    )}
                  </div>
                  {method.expiry && (
                    <div className="text-sm text-gray-500 mt-2">Expire: {method.expiry}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Déconnexion */}
          <button
            onClick={onLogout}
            className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-bold hover:from-red-600 hover:to-red-700 flex items-center justify-center space-x-2"
          >
            <FaSignOutAlt />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </div>
  );

  // ============ RENDU PRINCIPAL ============
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        userType="client" 
        onLogout={onLogout} 
        userData={userProfile}
        activePage={activePage}
        onNavigate={setActivePage}
        cartCount={cart.length}
        wishlistCount={wishlist.length}
      />
      
      <main className="flex-1 ml-64 p-8">
        {/* Notifications rapides */}
        {cart.length > 0 && activePage !== 'cart' && (
          <div className="fixed bottom-6 right-6 z-50">
            <button
              onClick={() => setActivePage('cart')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl flex items-center space-x-3 animate-bounce"
            >
              <FaShoppingCart />
              <span>{cart.length} article{cart.length > 1 ? 's' : ''} - {formatPrice(calculateCartTotal())}</span>
              <FaArrowRight />
            </button>
          </div>
        )}

        {/* Contenu de la page active */}
        {activePage === 'dashboard' && renderDashboardPage()}
        {activePage === 'products' && renderProductsPage()}
        {activePage === 'cart' && renderCartPage()}
        {activePage === 'orders' && renderOrdersPage()}
        {activePage === 'profile' && renderProfilePage()}
      </main>
    </div>
  );
};

export default ClientDashboard;