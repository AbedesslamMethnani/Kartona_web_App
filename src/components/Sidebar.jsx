import { 
  FaTachometerAlt, 
  FaBox, 
  FaShoppingCart, 
  FaSignOutAlt,
  FaUsers,
  FaTruck,
  FaUser,
  FaCog,
  FaBell,
  FaHistory
} from 'react-icons/fa';
import { defaultImages } from '../config/images';

const Sidebar = ({ userType, onLogout, userData, activePage, onNavigate }) => {
  const getLinks = () => {
    const baseLinks = [
      { 
        id: 'dashboard', 
        icon: <FaTachometerAlt />, 
        text: 'Tableau de Bord',
        color: 'text-blue-600'
      },
    ];

    if (userType === 'admin') {
      return [
        ...baseLinks,
        { id: 'clients', icon: <FaUsers />, text: 'Clients', color: 'text-green-600' },
        { id: 'suppliers', icon: <FaTruck />, text: 'Fournisseurs', color: 'text-purple-600' },
        { id: 'products', icon: <FaBox />, text: 'Produits', color: 'text-orange-600' },
        { id: 'orders', icon: <FaShoppingCart />, text: 'Commandes', color: 'text-red-600' },
        { id: 'settings', icon: <FaCog />, text: 'Paramètres', color: 'text-gray-600' },
      ];
    } else if (userType === 'supplier') {
      return [
        ...baseLinks,
        { id: 'products', icon: <FaBox />, text: 'Mes Produits', color: 'text-orange-600' },
        { id: 'orders', icon: <FaShoppingCart />, text: 'Commandes Reçues', color: 'text-red-600' },
        { id: 'history', icon: <FaHistory />, text: 'Historique', color: 'text-indigo-600' },
        { id: 'notifications', icon: <FaBell />, text: 'Notifications', color: 'text-yellow-600' },
      ];
    } else {
      return [
        ...baseLinks,
        { id: 'products', icon: <FaBox />, text: 'Produits', color: 'text-orange-600' },
        { id: 'cart', icon: <FaShoppingCart />, text: 'Panier', color: 'text-red-600' },
        { id: 'orders', icon: <FaHistory />, text: 'Mes Commandes', color: 'text-indigo-600' },
        { id: 'profile', icon: <FaUser />, text: 'Mon Profil', color: 'text-green-600' },
      ];
    }
  };

  return (
    <div className="w-64 bg-white shadow-lg h-screen fixed left-0 top-0 p-6 flex flex-col">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-kartona-blue">Kartona</h1>
        <p className="text-sm text-gray-500"></p>
      </div>

      {/* User Info */}
      <div className="flex items-center mb-8 p-3 bg-gray-50 rounded-lg">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
          {userData?.initials || 'MA'}
        </div>
        <div>
          <p className="font-medium text-gray-800">{userData?.name || 'Utilisateur'}</p>
          <p className="text-xs text-gray-500 capitalize">{userType || 'client'}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 flex-1">
        {getLinks().map((link) => (
          <button
            key={link.id}
            onClick={() => onNavigate?.(link.id)}
            className={`sidebar-link w-full text-left ${activePage === link.id ? 'active' : ''}`}
          >
            <span className={link.color}>{link.icon}</span>
            <span>{link.text}</span>
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="pt-6 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="sidebar-link w-full text-left text-red-600 hover:bg-red-50"
        >
          <FaSignOutAlt />
          <span>Déconnexion</span>
        </button>
        <p className="text-xs text-gray-500 mt-4 text-center">
          
        </p>
      </div>
    </div>
  );
};

export default Sidebar;