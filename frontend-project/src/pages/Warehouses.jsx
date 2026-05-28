import { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import '../App.css';

const Warehouses = () => {
  const [warehouses, setWarehouses] = useState([]);
  const [formData, setFormData] = useState({
    warehouseCode: '',
    warehouseName: '',
    warehouseLocation: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWarehouses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/warehouses');
      setWarehouses(response.data);
    } catch (err) {
      setError('Failed to fetch warehouses');
    }
  };

  useEffect(() => {
    fetchWarehouses();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/warehouses', formData);
      setMessage(response.data.message);
      setFormData({
        warehouseCode: '',
        warehouseName: '',
        warehouseLocation: ''
      });
      fetchWarehouses();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create warehouse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="md:flex md:gap-6">
        {/* Form Section */}
        <div className="md:w-1/3 mb-6 md:mb-0">
          <div className="form-container">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Warehouse</h2>
            
            {message && (
              <div className="notification notification-success">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>{message}</span>
              </div>
            )}
            
            {error && (
              <div className="notification notification-error">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="form-group">
                <label className="form-label">Warehouse Code *</label>
                <input
                  type="text"
                  name="warehouseCode"
                  value={formData.warehouseCode}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="e.g., WH001"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Warehouse Name *</label>
                <input
                  type="text"
                  name="warehouseName"
                  value={formData.warehouseName}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Enter warehouse name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Warehouse Location *</label>
                <textarea
                  name="warehouseLocation"
                  value={formData.warehouseLocation}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="form-input"
                  placeholder="Enter warehouse location/address"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-submit"
              >
                {loading ? 'Adding...' : 'Add Warehouse'}
              </button>
            </form>
          </div>
        </div>

        {/* Warehouses List Section */}
        <div className="md:w-2/3">
          <div className="table-wrapper">
            <div className="table-header">
              <h2 className="table-title">Warehouses List</h2>
            </div>
            
            {warehouses.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🏭</div>
                <p className="empty-state-text">No warehouses found</p>
                <p className="empty-state-subtext">Add your first warehouse to get started!</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th className="text-left">Code</th>
                      <th className="text-left">Name</th>
                      <th className="text-left">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {warehouses.map((warehouse, index) => (
                      <tr key={warehouse.warehouseCode} style={{ animationDelay: `${index * 0.05}s` }}>
                        <td>
                          <span className="row-number">{warehouse.warehouseCode.substring(0, 2).toUpperCase()}</span>
                          <span className="ml-2">{warehouse.warehouseCode}</span>
                        </td>
                        <td className="font-medium">{warehouse.warehouseName}</td>
                        <td>
                          <span className="badge badge-green">{warehouse.warehouseLocation}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Warehouses;