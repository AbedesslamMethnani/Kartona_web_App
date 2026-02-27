import { useState } from 'react';
import PropTypes from 'prop-types';
import { 
  FaEye, 
  FaEdit, 
  FaTrash, 
  FaCheck, 
  FaTimes,
  FaTruck,
  FaBoxOpen,
  FaClock
} from 'react-icons/fa';

const OrderTable = ({ 
  orders, 
  onView, 
  onEdit, 
  onDelete, 
  onUpdateStatus,
  showActions = true,
  userType = 'admin'
}) => {
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('asc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Fonction pour extraire le montant numérique
  const extractAmount = (priceStr) => {
    if (!priceStr) return 0;
    const match = priceStr.match(/[\d,\.]+/);
    if (!match) return 0;
    return parseFloat(match[0].replace(',', ''));
  };

  const sortedOrders = [...orders].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];
    
    if (sortField === 'date') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    } else if (sortField === 'total') {
      aValue = extractAmount(aValue);
      bValue = extractAmount(bValue);
    }
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const getStatusBadge = (status) => {
    const statusConfig = {
      'en attente': { color: 'badge-warning', icon: <FaClock className="mr-1" /> },
      'en cours': { color: 'badge-info', icon: <FaBoxOpen className="mr-1" /> },
      'expédiée': { color: 'badge-primary', icon: <FaTruck className="mr-1" /> },
      'livrée': { color: 'badge-success', icon: <FaCheck className="mr-1" /> },
      'annulée': { color: 'badge-danger', icon: <FaTimes className="mr-1" /> }
    };

    const config = statusConfig[status.toLowerCase()] || { color: 'badge-secondary', icon: null };
    
    return (
      <span className={`badge ${config.color} flex items-center`}>
        {config.icon}
        {status}
      </span>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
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
    <div className="bg-white rounded-xl shadow-card overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th 
                className="table-header cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('id')}
              >
                <div className="flex items-center">
                  ID
                  {sortField === 'id' && (
                    <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="table-header cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('client')}
              >
                <div className="flex items-center">
                  Client
                  {sortField === 'client' && (
                    <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="table-header cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center">
                  Date
                  {sortField === 'date' && (
                    <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="table-header cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('total')}
              >
                <div className="flex items-center">
                  Total
                  {sortField === 'total' && (
                    <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="table-header cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center">
                  Statut
                  {sortField === 'status' && (
                    <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              {showActions && (
                <th className="table-header text-right">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="table-cell font-medium">{order.id}</td>
                <td className="table-cell">
                  <div>
                    <p className="font-medium">{order.client}</p>
                    {order.email && (
                      <p className="text-xs text-gray-500">{order.email}</p>
                    )}
                  </div>
                </td>
                <td className="table-cell">{formatDate(order.date)}</td>
                <td className="table-cell font-bold tn-price">
                  {formatPrice(extractAmount(order.total))} DT
                </td>
                <td className="table-cell">
                  {getStatusBadge(order.status)}
                </td>
                {showActions && (
                  <td className="table-cell">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => onView(order)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Voir détails"
                      >
                        <FaEye />
                      </button>
                      
                      {userType === 'admin' || userType === 'supplier' ? (
                        <button
                          onClick={() => onEdit(order)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <FaEdit />
                        </button>
                      ) : null}
                      
                      {onUpdateStatus && (
                        <select
                          value={order.status}
                          onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                          className="p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          title="Changer statut"
                        >
                          <option value="en attente">En attente</option>
                          <option value="en cours">En cours</option>
                          <option value="expédiée">Expédiée</option>
                          <option value="livrée">Livrée</option>
                          <option value="annulée">Annulée</option>
                        </select>
                      )}
                      
                      {userType === 'admin' && (
                        <button
                          onClick={() => onDelete(order.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Supprimer"
                        >
                          <FaTrash />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {orders.length === 0 && (
        <div className="py-12 text-center">
          <FaBoxOpen className="text-4xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Aucune commande trouvée</p>
        </div>
      )}
    </div>
  );
};

OrderTable.propTypes = {
  orders: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      client: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      total: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
      email: PropTypes.string
    })
  ).isRequired,
  onView: PropTypes.func,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onUpdateStatus: PropTypes.func,
  showActions: PropTypes.bool,
  userType: PropTypes.oneOf(['admin', 'supplier', 'client'])
};

OrderTable.defaultProps = {
  onView: () => {},
  onEdit: () => {},
  onDelete: () => {},
  onUpdateStatus: null,
  showActions: true,
  userType: 'admin'
};

export default OrderTable;