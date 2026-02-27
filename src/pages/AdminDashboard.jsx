// pages/AdminDashboard.js
import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import OrderTable from '../components/OrderTable';
import Image from '../components/Image';
import { 
  FaUsers, 
  FaTruck, 
  FaBoxOpen, 
  FaShoppingCart,
  FaChartLine,
  FaPlus,
  FaSearch,
  FaFilter,
  FaEye,
  FaEdit,
  FaTrash,
  FaCheck,
  FaTimes,
  FaDollarSign,
  FaUserPlus,
  FaStore,
  FaCogs,
  FaBell,
  FaShieldAlt,
  FaFileExport,
  FaClipboardList,
  FaChartBar,
  FaCreditCard,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
  FaStar,
  FaExclamationTriangle,
  FaPercent,
  FaTachometerAlt,
  FaCamera,
  FaImage,
  FaPhotoVideo,
  FaUpload
} from 'react-icons/fa';

// Images pour les produits
const productImages = [
  'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1585298723685-f5c80b8e1e5e?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=400&fit=crop'
];

// Images pour les avatars clients
const clientAvatars = [
  'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop'
];

const AdminDashboard = ({ onLogout, userData }) => {
  const [activePage, setActivePage] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('overview');
  
  // Données statistiques
  const [stats, setStats] = useState({
    clients: 156,
    suppliers: 42,
    products: 289,
    orders: 743,
    revenue: '2,456,789.000 DT',
    pendingOrders: 23,
    lowStockProducts: 18,
    activeUsers: 89
  });

  // Données des clients (noms tunisiens)
  const [clients, setClients] = useState([
    {
      id: 1,
      name: 'Ahmed Ben Ammar',
      email: 'ahmed.benammar@email.com',
      phone: '+216 12 345 678',
      joinDate: '2023-05-15',
      orders: 12,
      totalSpent: '45,678.000 DT',
      status: 'actif',
      lastLogin: '2024-01-20',
      address: 'Tunis, Tunisie',
      avatar: clientAvatars[0]
    },
    {
      id: 2,
      name: 'Fatma Trabelsi',
      email: 'fatma.trabelsi@email.com',
      phone: '+216 23 456 789',
      joinDate: '2023-08-22',
      orders: 8,
      totalSpent: '23,456.000 DT',
      status: 'actif',
      lastLogin: '2024-01-19',
      address: 'Sousse, Tunisie',
      avatar: clientAvatars[1]
    },
    {
      id: 3,
      name: 'Mohamed Chaouch',
      email: 'mohamed.chaouch@email.com',
      phone: '+216 34 567 890',
      joinDate: '2023-11-10',
      orders: 15,
      totalSpent: '67,890.000 DT',
      status: 'actif',
      lastLogin: '2024-01-21',
      address: 'Sfax, Tunisie',
      avatar: clientAvatars[2]
    },
    {
      id: 4,
      name: 'Leila Bouazizi',
      email: 'leila.bouazizi@email.com',
      phone: '+216 45 678 901',
      joinDate: '2023-12-05',
      orders: 3,
      totalSpent: '8,765.000 DT',
      status: 'inactif',
      lastLogin: '2023-12-25',
      address: 'Bizerte, Tunisie',
      avatar: clientAvatars[3]
    },
    {
      id: 5,
      name: 'Khalil Gharbi',
      email: 'khalil.gharbi@email.com',
      phone: '+216 56 789 012',
      joinDate: '2024-01-02',
      orders: 5,
      totalSpent: '15,432.000 DT',
      status: 'actif',
      lastLogin: '2024-01-22',
      address: 'Monastir, Tunisie',
      avatar: clientAvatars[4]
    }
  ]);

  // Données des fournisseurs (noms tunisiens)
  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      name: 'TechnoTunisie SARL',
      email: 'contact@technotunisie.tn',
      phone: '+216 70 123 456',
      products: 45,
      rating: 4.8,
      status: 'vérifié',
      joinDate: '2023-03-10',
      totalSales: '1,234,567.000 DT',
      commission: '12.5%',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'ElectroMaghrébine',
      email: 'info@electromaghreb.tn',
      phone: '+216 71 234 567',
      products: 32,
      rating: 4.5,
      status: 'vérifié',
      joinDate: '2023-06-15',
      totalSales: '876,543.000 DT',
      commission: '15%',
      logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop'
    },
    {
      id: 3,
      name: 'Mobilier Carthage',
      email: 'sales@mobiliercarthage.tn',
      phone: '+216 72 345 678',
      products: 28,
      rating: 4.2,
      status: 'en attente',
      joinDate: '2023-09-20',
      totalSales: '345,678.000 DT',
      commission: '10%',
      logo: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop'
    },
    {
      id: 4,
      name: 'Solutions Numériques Tunis',
      email: 'support@snt.tn',
      phone: '+216 73 456 789',
      products: 19,
      rating: 4.7,
      status: 'vérifié',
      joinDate: '2023-11-05',
      totalSales: '567,890.000 DT',
      commission: '14%',
      logo: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=200&h=200&fit=crop'
    }
  ]);

  // Données des produits
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Laptop Gaming Elite',
      category: 'Électronique',
      price: '4,899.000 DT',
      stock: 45,
      supplier: 'TechnoTunisie SARL',
      status: 'en stock',
      sales: 156,
      rating: 4.7,
      createdAt: '2023-10-15',
      image: productImages[0],
      images: [
        productImages[0],
        'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=400&fit=crop'
      ]
    },
    {
      id: 2,
      name: 'Smartphone Pro Max',
      category: 'Téléphonie',
      price: '3,299.000 DT',
      stock: 28,
      supplier: 'ElectroMaghrébine',
      status: 'en stock',
      sales: 234,
      rating: 4.8,
      createdAt: '2023-11-20',
      image: productImages[1],
      images: [
        productImages[1],
        'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=400&fit=crop'
      ]
    },
    {
      id: 3,
      name: 'Casque Audio Premium',
      category: 'Audio',
      price: '899.000 DT',
      stock: 8,
      supplier: 'Solutions Numériques Tunis',
      status: 'limité',
      sales: 89,
      rating: 4.5,
      createdAt: '2023-12-05',
      image: productImages[2],
      images: [
        productImages[2],
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=400&fit=crop'
      ]
    },
    {
      id: 4,
      name: 'Tablette Graphique',
      category: 'Électronique',
      price: '1,799.000 DT',
      stock: 0,
      supplier: 'TechnoTunisie SARL',
      status: 'rupture',
      sales: 67,
      rating: 4.9,
      createdAt: '2024-01-10',
      image: productImages[3],
      images: [
        productImages[3],
        'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=400&fit=crop'
      ]
    },
    {
      id: 5,
      name: 'Écran Gaming 27" 4K',
      category: 'Électronique',
      price: '2,499.000 DT',
      stock: 22,
      supplier: 'TechnoTunisie SARL',
      status: 'en stock',
      sales: 112,
      rating: 4.6,
      createdAt: '2024-01-05',
      image: productImages[4],
      images: [
        productImages[4],
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=400&fit=crop'
      ]
    },
    {
      id: 6,
      name: 'Souris Gaming RGB',
      category: 'Périphériques',
      price: '333.000 DT',
      stock: 65,
      supplier: 'ElectroMaghrébine',
      status: 'en stock',
      sales: 456,
      rating: 4.3,
      createdAt: '2023-12-15',
      image: productImages[5],
      images: [
        productImages[5],
        'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=400&fit=crop'
      ]
    }
  ]);

  // Données des commandes (noms tunisiens)
  const [orders, setOrders] = useState([
    { 
      id: 1, 
      client: 'Ahmed Ben Ammar', 
      email: 'ahmed.benammar@email.com', 
      date: '2024-01-20', 
      total: '7,200.000 DT', 
      status: 'livrée',
      supplier: 'TechnoTunisie SARL',
      items: 2,
      clientAvatar: clientAvatars[0]
    },
    { 
      id: 2, 
      client: 'Fatma Trabelsi', 
      email: 'fatma.trabelsi@email.com', 
      date: '2024-01-19', 
      total: '5,832.000 DT', 
      status: 'en cours',
      supplier: 'ElectroMaghrébine',
      items: 1,
      clientAvatar: clientAvatars[1]
    },
    { 
      id: 3, 
      client: 'Mohamed Chaouch', 
      email: 'mohamed.chaouch@email.com', 
      date: '2024-01-18', 
      total: '12,450.000 DT', 
      status: 'expédiée',
      supplier: 'Solutions Numériques Tunis',
      items: 3,
      clientAvatar: clientAvatars[2]
    },
    { 
      id: 4, 
      client: 'Leila Bouazizi', 
      email: 'leila.bouazizi@email.com', 
      date: '2024-01-17', 
      total: '3,987.000 DT', 
      status: 'en attente',
      supplier: 'Mobilier Carthage',
      items: 2,
      clientAvatar: clientAvatars[3]
    },
    { 
      id: 5, 
      client: 'Khalil Gharbi', 
      email: 'khalil.gharbi@email.com', 
      date: '2024-01-16', 
      total: '8,765.000 DT', 
      status: 'annulée',
      supplier: 'TechnoTunisie SARL',
      items: 1,
      clientAvatar: clientAvatars[4]
    }
  ]);

  // Formater les prix
  const formatPrice = (price) => {
    if (typeof price === 'string') {
      return price;
    }
    return price.toLocaleString('fr-TN', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    }) + ' DT';
  };

  // Rendu du tableau de bord
  const renderDashboard = () => (
    <div className="space-y-8">
      {/* En-tête avec photo d'admin */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src=""
              alt=""
              className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
            />
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Tableau de Bord</h1>
            <p className="text-gray-600">Bonjour {userData?.name || 'Administrateur'} </p>
          </div>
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

      {/* Cartes statistiques avec icônes colorées */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Clients" 
          value={stats.clients} 
          icon={<FaUsers />} 
          color="blue"
          trend="+12%"
          subtitle={`${stats.activeUsers} actifs`}
          image={clientAvatars[0]}
        />
        <DashboardCard 
          title="Fournisseurs" 
          value={stats.suppliers} 
          icon={<FaTruck />} 
          color="green"
          trend="+5%"
          subtitle="Sources de produits"
          image="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop"
        />
        <DashboardCard 
          title="Produits" 
          value={stats.products} 
          icon={<FaBoxOpen />} 
          color="purple"
          trend="+8%"
          subtitle={`${stats.lowStockProducts} stock faible`}
          image={productImages[0]}
        />
        <DashboardCard 
          title="Commandes" 
          value={stats.orders} 
          icon={<FaShoppingCart />} 
          color="orange"
          trend="+15%"
          subtitle={`${stats.pendingOrders} en attente`}
          image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop"
        />
      </div>

      {/* Graphiques et visualisations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Revenu Mensuel</h3>
            <FaChartLine className="text-2xl opacity-80" />
          </div>
          <div className="flex items-end space-x-2 mb-4">
            <div className="flex-1">
              <p className="text-3xl font-bold mb-2">2,456,789.000 DT</p>
              <p className="text-blue-100">+18.5% ce mois</p>
            </div>
            <Image
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200&h=200&fit=crop"
              alt="Revenue"
              className="w-16 h-16 rounded-lg opacity-90"
            />
          </div>
          <div className="w-full bg-blue-400 bg-opacity-30 rounded-full h-2">
            <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Ventes Réussies</h3>
            <FaCheck className="text-2xl opacity-80" />
          </div>
          <div className="flex items-end space-x-2 mb-4">
            <div className="flex-1">
              <p className="text-3xl font-bold mb-2">98.2%</p>
              <p className="text-green-100">Taux de réussite élevé</p>
            </div>
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <FaChartLine className="text-2xl" />
            </div>
          </div>
          <div className="w-full bg-green-400 bg-opacity-30 rounded-full h-2">
            <div className="bg-white h-2 rounded-full" style={{ width: '98%' }}></div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Moyenne Commande</h3>
            <FaDollarSign className="text-2xl opacity-80" />
          </div>
          <div className="flex items-end space-x-2 mb-4">
            <div className="flex-1">
              <p className="text-3xl font-bold mb-2">3,305.000 DT</p>
              <p className="text-purple-100">+7.3% ce trimestre</p>
            </div>
            <Image
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop"
              alt="Average Order"
              className="w-16 h-16 rounded-lg opacity-90"
            />
          </div>
          <div className="w-full bg-purple-400 bg-opacity-30 rounded-full h-2">
            <div className="bg-white h-2 rounded-full" style={{ width: '73%' }}></div>
          </div>
        </div>
      </div>

      {/* Photos des produits populaires */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-800">Produits Populaires</h3>
          <button className="text-blue-600 hover:text-blue-800 text-sm flex items-center">
            <FaPhotoVideo className="mr-2" />
            Galerie
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {products.slice(0, 6).map((product, index) => (
            <div key={product.id} className="group relative">
              <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-blue-600 tn-price">{product.price}</p>
                  <span className="text-xs text-gray-500">{product.sales} ventes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tableaux avec photos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Commandes récentes avec photos clients */}
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">Commandes Récentes</h3>
            <button className="text-blue-600 hover:text-blue-800 text-sm">
              Voir tout →
            </button>
          </div>
          <div className="space-y-4">
            {orders.slice(0, 5).map(order => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                <div className="flex items-center space-x-3">
                  <Image
                    src={order.clientAvatar}
                    alt={order.client}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium">#{order.id} - {order.client}</p>
                    <p className="text-sm text-gray-500">{order.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold tn-price">{order.total}</p>
                  <span className={`badge ${
                    order.status === 'livrée' ? 'badge-success' :
                    order.status === 'en cours' ? 'badge-warning' :
                    order.status === 'expédiée' ? 'badge-info' : 'badge-secondary'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nouveaux clients avec avatars */}
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">Nouveaux Clients</h3>
            <button className="text-blue-600 hover:text-blue-800 text-sm">
              Voir tout →
            </button>
          </div>
          <div className="space-y-4">
            {clients.slice(0, 5).map(client => (
              <div key={client.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Image
                      src={client.avatar}
                      alt={client.name}
                      className="w-10 h-10 rounded-full"
                    />
                    {client.status === 'actif' && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{client.name}</p>
                    <p className="text-sm text-gray-500">{client.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`badge ${client.status === 'actif' ? 'badge-success' : 'badge-secondary'}`}>
                    {client.status === 'actif' ? 'Actif' : 'Inactif'}
                  </span>
                  <p className="text-sm text-gray-500">{client.joinDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Galerie d'images produits */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            <FaPhotoVideo className="mr-2 text-purple-500" />
            Galerie Produits
          </h3>
          <button className="btn-primary flex items-center">
            <FaUpload className="mr-2" />
            Uploader
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {productImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg">
              <Image
                src={image}
                alt={`Produit ${index + 1}`}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <button className="bg-white p-2 rounded-full">
                  <FaEye className="text-gray-700" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Rendu gestion des clients avec photos
  const renderClientsPage = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Gestion des Clients</h1>
          <p className="text-gray-600">Voir et gérer la base clients avec photos</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button 
            onClick={() => console.log('Ajouter client')}
            className="btn-primary flex items-center"
          >
            <FaUserPlus className="mr-2" />
            Ajouter Client
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
            <FaFileExport className="mr-2" />
            Exporter
          </button>
        </div>
      </div>

      {/* Galerie clients */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Portrait Clients</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {clients.map(client => (
            <div key={client.id} className="text-center">
              <div className="relative mx-auto mb-3">
                <Image
                  src={client.avatar}
                  alt={client.name}
                  className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
                />
                <div className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-2 border-white ${
                  client.status === 'actif' ? 'bg-green-500' : 'bg-gray-400'
                }`}></div>
              </div>
              <p className="font-medium text-sm">{client.name}</p>
              <p className="text-xs text-gray-500">{client.orders} commandes</p>
              <p className="text-xs font-bold tn-price">{client.totalSpent}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tableau clients avec photos */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">Photo</th>
                <th className="table-header">Client</th>
                <th className="table-header">Coordonnées</th>
                <th className="table-header">Date Inscription</th>
                <th className="table-header">Commandes</th>
                <th className="table-header">Achats</th>
                <th className="table-header">Statut</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {clients.map(client => (
                <tr key={client.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <Image
                      src={client.avatar}
                      alt={client.name}
                      className="w-10 h-10 rounded-full"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{client.name}</p>
                      <p className="text-sm text-gray-500">ID: {client.id}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <FaEnvelope className="text-gray-400 mr-2" size={14} />
                        <span className="text-sm">{client.email}</span>
                      </div>
                      <div className="flex items-center">
                        <FaPhone className="text-gray-400 mr-2" size={14} />
                        <span className="text-sm">{client.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div>{new Date(client.joinDate).toLocaleDateString('fr-FR')}</div>
                      <div className="text-gray-500">Dernière connexion: {new Date(client.lastLogin).toLocaleDateString('fr-FR')}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-center">
                      <span className="font-bold">{client.orders}</span>
                      <div className="text-xs text-gray-500">commandes</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold tn-price">{client.totalSpent}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className={`badge ${client.status === 'actif' ? 'badge-success' : 'badge-secondary'}`}>
                        {client.status === 'actif' ? 'Actif' : 'Inactif'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 p-1">
                        <FaEdit />
                      </button>
                      <button className="text-green-600 hover:text-green-800 p-1">
                        <FaEye />
                      </button>
                      <button className="text-red-600 hover:text-red-800 p-1">
                        <FaTrash />
                      </button>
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

  // Rendu gestion des fournisseurs avec logos
  const renderSuppliersPage = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Gestion des Fournisseurs</h1>
          <p className="text-gray-600">Fournisseurs avec logos et images</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button className="btn-primary flex items-center">
            <FaPlus className="mr-2" />
            Ajouter Fournisseur
          </button>
        </div>
      </div>

      {/* Gallery logos fournisseurs */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Logos Fournisseurs</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {suppliers.map(supplier => (
            <div key={supplier.id} className="text-center p-4 border rounded-lg hover:shadow-md transition-shadow">
              <div className="mb-4">
                <Image
                  src={supplier.logo}
                  alt={supplier.name}
                  className="w-20 h-20 rounded-lg mx-auto object-cover"
                />
              </div>
              <h4 className="font-bold text-gray-800">{supplier.name}</h4>
              <div className="flex items-center justify-center mt-2">
                <FaStar className="text-yellow-400 mr-1" />
                <span className="font-bold">{supplier.rating}</span>
                <span className="text-gray-500 text-sm ml-1">/5</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{supplier.products} produits</p>
              <p className="text-sm font-bold tn-price mt-1">{supplier.totalSales}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tableau fournisseurs avec logos */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">Logo</th>
                <th className="table-header">Fournisseur</th>
                <th className="table-header">Coordonnées</th>
                <th className="table-header">Produits</th>
                <th className="table-header">Évaluation</th>
                <th className="table-header">Ventes</th>
                <th className="table-header">Statut</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {suppliers.map(supplier => (
                <tr key={supplier.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <Image
                      src={supplier.logo}
                      alt={supplier.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{supplier.name}</p>
                      <p className="text-sm text-gray-500">ID: {supplier.id}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <FaEnvelope className="text-gray-400 mr-2" size={14} />
                        <span className="text-sm">{supplier.email}</span>
                      </div>
                      <div className="flex items-center">
                        <FaPhone className="text-gray-400 mr-2" size={14} />
                        <span className="text-sm">{supplier.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-center">
                      <span className="font-bold text-lg">{supplier.products}</span>
                      <div className="text-xs text-gray-500">produit(s)</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span className="font-bold">{supplier.rating}</span>
                      <span className="text-gray-500 text-sm ml-1">/5</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold tn-price">{supplier.totalSales}</div>
                    <div className="text-xs text-gray-500">Commission: {supplier.commission}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className={`badge ${
                        supplier.status === 'vérifié' ? 'badge-success' : 'badge-warning'
                      }`}>
                        {supplier.status === 'vérifié' ? 'Vérifié' : 'En attente'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 p-1">
                        <FaEdit />
                      </button>
                      <button className="text-green-600 hover:text-green-800 p-1">
                        <FaEye />
                      </button>
                      <button className="text-red-600 hover:text-red-800 p-1">
                        <FaTrash />
                      </button>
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

  // Rendu gestion des produits avec gallery
  const renderProductsPage = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Gestion des Produits</h1>
          <p className="text-gray-600">Produits avec photos haute qualité</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button className="btn-primary flex items-center">
            <FaPlus className="mr-2" />
            Ajouter Produit
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
            <FaUpload className="mr-2" />
            Uploader Images
          </button>
        </div>
      </div>

      {/* Gallery produits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-card overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative">
              <div className="h-48 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute top-3 right-3">
                <span className={`badge ${
                  product.status === 'en stock' ? 'badge-success' :
                  product.status === 'limité' ? 'badge-warning' : 'badge-danger'
                }`}>
                  {product.status}
                </span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-gray-800 text-lg mb-2">{product.name}</h3>
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-blue-600 tn-price">{product.price}</span>
                <div className="flex items-center">
                  <FaStar className="text-yellow-400 mr-1" />
                  <span className="font-bold">{product.rating}</span>
                  <span className="text-gray-500 text-sm ml-1">/5</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <FaBoxOpen className="mr-2" />
                  <span>Stock: {product.stock}</span>
                </div>
                <span>{product.sales} ventes</span>
              </div>
              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center">
                  <FaEdit className="mr-2" />
                  Modifier
                </button>
                <button className="px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center justify-center">
                  <FaEye />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tableau des produits avec miniatures */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">Image</th>
                <th className="table-header">Produit</th>
                <th className="table-header">Catégorie</th>
                <th className="table-header">Prix</th>
                <th className="table-header">Stock</th>
                <th className="table-header">Fournisseur</th>
                <th className="table-header">Statut</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <div className="flex items-center mt-1">
                        <FaStar className="text-yellow-400 mr-1" size={14} />
                        <span className="text-sm">{product.rating}</span>
                        <span className="text-gray-500 text-sm ml-1">({product.sales})</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge badge-info">{product.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold tn-price">{product.price}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-center">
                      <span className="font-bold">{product.stock}</span>
                      <div className="text-xs text-gray-500">unités</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <p>{product.supplier}</p>
                      <p className="text-gray-500">{product.createdAt}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`badge ${
                      product.status === 'en stock' ? 'badge-success' :
                      product.status === 'limité' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 p-1">
                        <FaEdit />
                      </button>
                      <button className="text-green-600 hover:text-green-800 p-1">
                        <FaEye />
                      </button>
                      <button className="text-red-600 hover:text-red-800 p-1">
                        <FaTrash />
                      </button>
                      <button className="text-purple-600 hover:text-purple-800 p-1">
                        <FaImage />
                      </button>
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

  // Rendu principal
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        userType="admin" 
        onLogout={onLogout} 
        userData={userData}
        activePage={activePage}
        onNavigate={setActivePage}
      />
      
      <div className="ml-64 w-full p-8">
        {activePage === 'dashboard' && renderDashboard()}
        {activePage === 'clients' && renderClientsPage()}
        {activePage === 'suppliers' && renderSuppliersPage()}
        {activePage === 'products' && renderProductsPage()}
        {activePage === 'orders' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Commandes</h1>
                <p className="text-gray-600">Gestion des commandes clients</p>
              </div>
            </div>
            <OrderTable
              orders={orders}
              onView={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
              onUpdateStatus={() => {}}
              userType="admin"
              showActions={true}
            />
          </div>
        )}
        {activePage === 'settings' && (
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop"
                  alt="Paramètres"
                  className="w-16 h-16 rounded-full"
                />
                <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full">
                  <FaCamera size={12} />
                </button>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Paramètres</h1>
                <p className="text-gray-600">Configuration de la plateforme</p>
              </div>
            </div>
            {/* Contenu paramètres... */}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;