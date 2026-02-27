import { useState } from 'react';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaLock,
  FaBell,
  FaShieldAlt,
  FaCreditCard,
  FaHistory,
  FaStar,
  FaEdit,
  FaCamera,
  FaCheck,
  FaTimes,
  FaShoppingBag,
  FaHeart,
  FaBox
} from 'react-icons/fa';
import Image from './Image';
import { getRandomAvatar } from '../config/images';

const Profile = ({ user, onUpdateProfile, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'Abedesslem Methnani',
    email: user?.email || 'Abdslam methani@gmail.com',
    phone: '+216 54 982 511',
    address: 'Kalaa Kabira Sousse',
    bio: 'Client fidèle depuis 2023',
    notifications: true,
    newsletter: true,
    twoFactor: false
  });

  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  // Formater les prix en DT
  const formatPrice = (price) => {
    const num = typeof price === 'string' ? 
      parseFloat(price.replace('€', '').replace(',', '.')) : 
      price;
    
    if (isNaN(num)) return '0.000 DT';
    
    return num.toLocaleString('fr-TN', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    }) + ' DT';
  };

  // Convertir les prix des commandes en DT
  const orders = [
    { id: 1, date: '2024-01-15', total: 399.600, status: 'livrée' }, // 120€ → 399.60 DT
    { id: 2, date: '2024-01-10', total: 283.050, status: 'livrée' }, // 85€ → 283.05 DT
    { id: 3, date: '2024-01-05', total: 765.900, status: 'en cours' }, // 230€ → 765.90 DT
  ];

  // Convertir les prix des favoris en DT
  const favorites = [
    { id: 1, name: 'Écran Gaming 24"', price: 399.600 }, // 120€ → 399.60 DT
    { id: 2, name: 'Clavier Mécanique', price: 296.370 }, // 89€ → 296.37 DT
    { id: 3, name: 'Casque Audio Pro', price: 662.670 }, // 199€ → 662.67 DT
  ];

  // Calculer les dépenses totales en DT
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);

  const handleSave = () => {
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (passwordData.new !== passwordData.confirm) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    console.log('Changer mot de passe:', passwordData);
    setPasswordData({ current: '', new: '', confirm: '' });
  };

  // Supprimer un favori
  const removeFavorite = (id) => {
    console.log('Supprimer favori:', id);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Mon Profil</h1>
        <p className="text-gray-600">
          Gérez vos informations personnelles et préférences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Colonne gauche - Profil */}
        <div className="lg:col-span-2">
          {/* Carte profil */}
          <div className="bg-white rounded-xl shadow-card p-6 mb-6">
            <div className="flex flex-col md:flex-row items-start md:items-center mb-6">
              <div className="relative mb-4 md:mb-0 md:mr-6">
                <Image
                  src={getRandomAvatar()}
                  alt={formData.name}
                  className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
                />
                <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                  <FaCamera />
                </button>
              </div>
              
              <div className="flex-1">
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="text-2xl font-bold text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 mb-2 w-full"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{formData.name}</h2>
                )}
                <div className="flex items-center text-gray-600 mb-3">
                  <FaStar className="text-yellow-400 mr-1" />
                  <span className="font-medium mr-2">4.8/5</span>
                  <span className="text-sm">Client depuis Jan 2023</span>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                      isEditing ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'btn-primary'
                    }`}
                  >
                    {isEditing ? <FaCheck className="mr-2" /> : <FaEdit className="mr-2" />}
                    {isEditing ? 'Sauvegarder' : 'Modifier le profil'}
                  </button>
                  {isEditing && (
                    <button
                      onClick={() => setIsEditing(false)}
                      className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
                    >
                      <FaTimes className="mr-2" />
                      Annuler
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Informations personnelles */}
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaUser className="mr-2 text-blue-500" />
              Informations personnelles
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Nom complet</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="input-field"
                  />
                ) : (
                  <div className="p-3 bg-gray-50 rounded-lg">{formData.name}</div>
                )}
              </div>
              
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="input-field"
                  />
                ) : (
                  <div className="p-3 bg-gray-50 rounded-lg flex items-center">
                    <FaEnvelope className="mr-2 text-gray-400" />
                    {formData.email}
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm text-gray-600 mb-1">Téléphone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="input-field"
                  />
                ) : (
                  <div className="p-3 bg-gray-50 rounded-lg flex items-center">
                    <FaPhone className="mr-2 text-gray-400" />
                    {formData.phone}
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm text-gray-600 mb-1">Adresse</label>
                {isEditing ? (
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="input-field"
                    rows="2"
                  />
                ) : (
                  <div className="p-3 bg-gray-50 rounded-lg flex items-start">
                    <FaMapMarkerAlt className="mr-2 text-gray-400 mt-1" />
                    {formData.address}
                  </div>
                )}
              </div>
            </div>

            {/* Bio */}
            <div className="mb-6">
              <label className="block text-sm text-gray-600 mb-1">Bio</label>
              {isEditing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="input-field"
                  rows="3"
                />
              ) : (
                <div className="p-3 bg-gray-50 rounded-lg">{formData.bio}</div>
              )}
            </div>
          </div>

          {/* Changer mot de passe */}
          <div className="bg-white rounded-xl shadow-card p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaLock className="mr-2 text-red-500" />
              Sécurité
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Mot de passe actuel</label>
                <input
                  type="password"
                  value={passwordData.current}
                  onChange={(e) => setPasswordData({...passwordData, current: e.target.value})}
                  className="input-field"
                  placeholder="••••••••"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Nouveau mot de passe</label>
                  <input
                    type="password"
                    value={passwordData.new}
                    onChange={(e) => setPasswordData({...passwordData, new: e.target.value})}
                    className="input-field"
                    placeholder="••••••••"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Confirmer le mot de passe</label>
                  <input
                    type="password"
                    value={passwordData.confirm}
                    onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})}
                    className="input-field"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              
              <button
                onClick={handlePasswordChange}
                className="btn-primary"
              >
                Changer le mot de passe
              </button>
            </div>
          </div>

          {/* Préférences */}
          <div className="bg-white rounded-xl shadow-card p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaBell className="mr-2 text-purple-500" />
              Préférences
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notifications par email</p>
                  <p className="text-sm text-gray-600">Recevez des mises à jour sur vos commandes</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.notifications}
                    onChange={(e) => setFormData({...formData, notifications: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Newsletter</p>
                  <p className="text-sm text-gray-600">Recevez nos offres spéciales</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.newsletter}
                    onChange={(e) => setFormData({...formData, newsletter: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Authentification à deux facteurs</p>
                  <p className="text-sm text-gray-600">Sécurité supplémentaire pour votre compte</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.twoFactor}
                    onChange={(e) => setFormData({...formData, twoFactor: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Colonne droite - Statistiques et actions */}
        <div>
          {/* Statistiques */}
          <div className="bg-white rounded-xl shadow-card p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4">Statistiques</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FaBox className="text-blue-500 mr-2" />
                  <span className="text-gray-600">Commandes totales</span>
                </div>
                <span className="font-bold text-gray-800">{orders.length}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FaShoppingBag className="text-green-500 mr-2" />
                  <span className="text-gray-600">Dépenses totales</span>
                </div>
                <span className="font-bold text-blue-600 tn-price total-amount-dt">
                  {formatPrice(totalSpent)}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FaHeart className="text-red-500 mr-2" />
                  <span className="text-gray-600">Favoris</span>
                </div>
                <span className="font-bold text-gray-800">{favorites.length}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FaStar className="text-yellow-500 mr-2" />
                  <span className="text-gray-600">Évaluation</span>
                </div>
                <span className="font-bold text-yellow-600">4.8/5</span>
              </div>
            </div>
          </div>

          {/* Commandes récentes */}
          <div className="bg-white rounded-xl shadow-card p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaHistory className="mr-2 text-purple-500" />
              Commandes récentes
            </h3>
            <div className="space-y-3">
              {orders.map(order => (
                <div key={order.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Commande #{order.id}</span>
                    <span className={`badge ${
                      order.status === 'livrée' ? 'badge-success' : 
                      order.status === 'en cours' ? 'badge-warning' : 'badge-info'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{new Date(order.date).toLocaleDateString('fr-FR')}</span>
                    <span className="font-bold tn-price">{formatPrice(order.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Favoris */}
          <div className="bg-white rounded-xl shadow-card p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <FaHeart className="mr-2 text-red-500" />
              Mes Favoris ({favorites.length})
            </h3>
            <div className="space-y-3">
              {favorites.map(fav => (
                <div key={fav.id} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg mr-3 flex items-center justify-center">
                    <FaBox className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{fav.name}</p>
                    <p className="text-sm text-gray-500 tn-price">{formatPrice(fav.price)}</p>
                  </div>
                  <button 
                    onClick={() => removeFavorite(fav.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    title="Retirer des favoris"
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Actions rapides */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
            <h3 className="font-bold mb-4">Actions rapides</h3>
            <div className="space-y-3">
              <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white py-3 rounded-lg transition-colors flex items-center justify-center">
                <FaCreditCard className="mr-2" />
                Moyens de paiement
              </button>
              <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white py-3 rounded-lg transition-colors flex items-center justify-center">
                <FaHistory className="mr-2" />
                Historique complet
              </button>
              <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white py-3 rounded-lg transition-colors flex items-center justify-center">
                <FaShieldAlt className="mr-2" />
                Confidentialité
              </button>
              <button
                onClick={onLogout}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg transition-colors flex items-center justify-center"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;