import { useState } from 'react';
import { 
  FaUser, 
  FaLock, 
  FaBuilding, 
  FaShoppingCart,
  FaEye,
  FaEyeSlash 
} from 'react-icons/fa';
import { defaultImages } from '../config/images';
import Image from '../components/Image';

const Login = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState('client');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const roles = [
  { role: 'client', icon: <FaUser />, label: 'Client', description: 'Acheter des produits' },
  { role: 'supplier', icon: <FaBuilding />, label: 'Fournisseur', description: 'Gérer vos produits' },
  { role: 'admin', icon: <FaLock />, label: 'Administrateur', description: 'Gérer la plateforme' },
];

   const demoCredentials = {
    client: { email: 'client@kartona.com', password: 'client123' },
    supplier: { email: 'fournisseur@kartona.com', password: 'supplier123' },
    admin: { email: 'admin@kartona.com', password: 'admin123' }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validation
    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      setIsLoading(false);
      return;
    }

    try {
      // Simulation d'authentification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Vérification des identifiants de démonstration
      const demo = demoCredentials[selectedRole];
  if (email === demo.email && password === demo.password) {
    const userData = {
      id: 1,
      name: selectedRole === 'supplier' ? 'Marie Fournisseur' : '...',
      email: email,
      initials: selectedRole === 'supplier' ? 'MF' : '...'
    };
        
        onLogin(selectedRole, userData);
      } else {
        setError('Email ou mot de passe incorrect');
      }
    } catch (err) {
      setError('Une erreur est survenue lors de la connexion');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = (role) => {
    setSelectedRole(role);
    const demo = demoCredentials[role];
    setEmail(demo.email);
    setPassword(demo.password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-4xl">
        <div className="md:flex">
          {/* Left side - Illustration */}
          <div className="md:w-1/2 bg-gradient-to-br from-blue-600 to-purple-600 p-8 text-white hidden md:flex flex-col justify-center">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">Kartona</h1>
              <p className="text-blue-100">Gestion Commerciale Intelligente</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                  <FaShoppingCart />
                </div>
                <div>
                  <h3 className="font-bold">Gestion des Commandes</h3>
                  <p className="text-sm text-blue-100">Suivez vos commandes en temps réel</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                  <FaBuilding />
                </div>
                <div>
                  <h3 className="font-bold">Fournisseurs</h3>
                  <p className="text-sm text-blue-100">Gérez vos produits et stocks</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                  <FaUser />
                </div>
                <div>
                  <h3 className="font-bold">Clients</h3>
                  <p className="text-sm text-blue-100">Comparez et achetez facilement</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-blue-400">
              <p className="text-sm text-blue-100">
                Développé avec React & Tailwind CSS
              </p>
            </div>
          </div>
          
          {/* Right side - Login Form */}
          <div className="md:w-1/2 p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <Image 
                  src={defaultImages.logo}
                  alt="Kartona Logo"
                  className="w-16 h-16"
                  fallbackSrc="/images/icons/kartona-logo.png"
                />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Connexion</h1>
              <p className="text-gray-600">Accédez à votre espace Kartona</p>
            </div>

            {/* Role Selection */}
            <div className="mb-6">
              <label className="block text-gray-700 mb-3 font-medium">
                Se connecter en tant que :
              </label>
              <div className="grid grid-cols-3 gap-3">
                {roles.map((item) => (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => setSelectedRole(item.role)}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                      selectedRole === item.role
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`text-2xl mb-2 ${
                      selectedRole === item.role ? 'text-blue-600' : 'text-gray-400'
                    }`}>
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.label}</span>
                    <span className="text-xs text-gray-500 mt-1">{item.description}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field"
                    placeholder="votre@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-field pr-10"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Demo Buttons */}
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Identifiants de démonstration :</p>
                <div className="flex space-x-2">
                  {roles.map((item) => (
                    <button
                      key={item.role}
                      type="button"
                      onClick={() => handleDemoLogin(item.role)}
                      className="flex-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary py-3 rounded-lg text-lg font-semibold mt-6"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Connexion...
                  </span>
                ) : (
                  'Se Connecter'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm">
                Application de gestion Kartona © 2024
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Développé avec React, Vite & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;