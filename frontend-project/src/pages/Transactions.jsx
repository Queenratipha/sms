import { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import '../App.css';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [formData, setFormData] = useState({
    productCode: '',
    warehouseCode: '',
    transactionDate: new Date().toISOString().split('T')[0],
    quantityMoved: '',
    transactionType: 'IN'
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [productsRes, warehousesRes, transactionsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/products'),
        axios.get('http://localhost:5000/api/warehouses'),
        axios.get('http://localhost:5000/api/transactions')
      ]);
      setProducts(productsRes.data);
      setWarehouses(warehousesRes.data);
      setTransactions(transactionsRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    }
  };

  useEffect(() => {
    fetchData();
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
      if (editingId) {
        await axios.put(`http://localhost:5000/api/transactions/${editingId}`, formData);
        setMessage('Transaction updated successfully');
      } else {
        await axios.post('http://localhost:5000/api/transactions', formData);
        setMessage('Transaction created successfully');
      }
      
      setFormData({
        productCode: '',
        warehouseCode: '',
        transactionDate: new Date().toISOString().split('T')[0],
        quantityMoved: '',
        transactionType: 'IN'
      });
      setEditingId(null);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/transactions/${id}`);
      const transaction = response.data;
      setFormData({
        productCode: transaction.productCode,
        warehouseCode: transaction.warehouseCode,
        transactionDate: transaction.transactionDate,
        quantityMoved: transaction.quantityMoved,
        transactionType: transaction.transactionType
      });
      setEditingId(id);
    } catch (err) {
      setError('Failed to fetch transaction');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;

    try {
      await axios.delete(`http://localhost:5000/api/transactions/${id}`);
      setMessage('Transaction deleted successfully');
      fetchData();
    } catch (err) {
      setError('Failed to delete transaction');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      productCode: '',
      warehouseCode: '',
      transactionDate: new Date().toISOString().split('T')[0],
      quantityMoved: '',
      transactionType: 'IN'
    });
  };

  return (
    <Layout>
      <div className="md:flex md:gap-6">
        {/* Form Section */}
        <div className="md:w-1/3 mb-6 md:mb-0">
          <div className="form-container">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {editingId ? 'Edit Transaction' : 'Add New Transaction'}
            </h2>
            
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
                <label className="form-label">Product *</label>
                <select
                  name="productCode"
                  value={formData.productCode}
                  onChange={handleChange}
                  required
                  className="form-select"
                >
                  <option value="">Select product</option>
                  {products.map((product) => (
                    <option key={product.productCode} value={product.productCode}>
                      {product.productName} ({product.productCode})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Warehouse *</label>
                <select
                  name="warehouseCode"
                  value={formData.warehouseCode}
                  onChange={handleChange}
                  required
                  className="form-select"
                >
                  <option value="">Select warehouse</option>
                  {warehouses.map((warehouse) => (
                    <option key={warehouse.warehouseCode} value={warehouse.warehouseCode}>
                      {warehouse.warehouseName} ({warehouse.warehouseCode})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Transaction Date *</label>
                <input
                  type="date"
                  name="transactionDate"
                  value={formData.transactionDate}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Quantity Moved *</label>
                <input
                  type="number"
                  name="quantityMoved"
                  value={formData.quantityMoved}
                  onChange={handleChange}
                  required
                  min="1"
                  className="form-input"
                  placeholder="Enter quantity"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Transaction Type *</label>
                <select
                  name="transactionType"
                  value={formData.transactionType}
                  onChange={handleChange}
                  required
                  className="form-select"
                >
                  <option value="IN">Stock In</option>
                  <option value="OUT">Stock Out</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-submit flex-1"
                >
                  {loading ? 'Processing...' : (editingId ? 'Update' : 'Add Transaction')}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-medium hover:border-gray-400 hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Transactions List Section */}
        <div className="md:w-2/3">
          <div className="table-wrapper">
            <div className="table-header">
              <h2 className="table-title">Transactions History</h2>
            </div>
            
            {transactions.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📊</div>
                <p className="empty-state-text">No transactions found</p>
                <p className="empty-state-subtext">Start by recording a transaction!</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th className="text-left">Date</th>
                      <th className="text-left">Product</th>
                      <th className="text-left">Warehouse</th>
                      <th className="text-left">Qty</th>
                      <th className="text-left">Type</th>
                      <th className="text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction, index) => (
                      <tr key={transaction.id} style={{ animationDelay: `${index * 0.05}s` }}>
                        <td>{new Date(transaction.transactionDate).toLocaleDateString()}</td>
                        <td className="font-medium">{transaction.productName}</td>
                        <td>
                          <span className="badge badge-green">{transaction.warehouseName}</span>
                        </td>
                        <td className="font-semibold">{transaction.quantityMoved}</td>
                        <td>
                          <span className={`badge ${
                            transaction.transactionType === 'IN'
                              ? 'badge-green'
                              : 'badge-red'
                          }`}>
                            {transaction.transactionType}
                          </span>
                        </td>
                        <td>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(transaction.id)}
                              className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(transaction.id)}
                              className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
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

export default Transactions;