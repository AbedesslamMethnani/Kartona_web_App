// App.js
import { useState } from 'react';
import Login from './pages/Login';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import SupplierDashboard from './pages/SupplierDashboard';

function App() {
  const [userRole, setUserRole] = useState(null);
  const [userData, setUserData] = useState(null);

  const handleLogin = (role, data) => {
    setUserRole(role);
    setUserData(data);
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserData(null);
  };

  const renderDashboard = () => {
    switch(userRole) {
      case 'client':
        return <ClientDashboard onLogout={handleLogout} userData={userData} />;
      case 'admin':
        return <AdminDashboard onLogout={handleLogout} userData={userData} />;
      case 'supplier':
        return <SupplierDashboard onLogout={handleLogout} userData={userData} />;
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="App">
      {renderDashboard()}
    </div>
  );
}

export default App;