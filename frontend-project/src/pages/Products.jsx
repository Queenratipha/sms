import { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import '../App.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    productCode: '',
    productName: '',
    category: '',
    quantityInStock: '',
    unitPrice: '',
    supplierName: '',
    dateReceived: new Date().toISOString().split('T')[0]
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch (err) {
      setError('Failed to fetch products');
    }
  };

  useEffect(() => {
    fetchProducts();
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
      const response = await axios.post('http://localhost:5000/api/products', formData);
      setMessage(response.data.message);
      setFormData({
        productCode: '',
        productName: '',
        category: '',
        quantityInStock: '',
        unitPrice: '',
        supplierName: '',
        dateReceived: new Date().toISOString().split('T')[0]
      });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create product');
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
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h2>
            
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
                <label className="form-label">Product Code *</label>
                <input
                  type="text"
                  name="productCode"
                  value={formData.productCode}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="e.g., PROD001"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Enter product name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="form-select"
                >
                  <option value="">Select category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Office Supplies">Office Supplies</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Food & Beverages">Food & Beverages</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Quantity in Stock</label>
                <input
                  type="number"
                  name="quantityInStock"
                  value={formData.quantityInStock}
                  onChange={handleChange}
                  min="0"
                  className="form-input"
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Unit Price *</label>
                <input
                  type="number"
                  name="unitPrice"
                  value={formData.unitPrice}
                  onChange={handleChange}
                  required
                  step="0.01"
                  min="0"
                  className="form-input"
                  placeholder="0.00"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Supplier Name *</label>
                <input
                  type="text"
                  name="supplierName"
                  value={formData.supplierName}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Enter supplier name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Date Received</label>
                <input
                  type="date"
                  name="dateReceived"
                  value={formData.dateReceived}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-submit"
              >
                {loading ? 'Adding...' : 'Add Product'}
              </button>
            </form>
          </div>
        </div>

        {/* Products List Section */}
        <div className="md:w-2/3">
          <div className="table-wrapper">
            <div className="table-header">
              <h2 className="table-title">Products List</h2>
            </div>
            
            {products.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📦</div>
                <p className="empty-state-text">No products found</p>
                <p className="empty-state-subtext">Add your first product to get started!</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th className="text-left">Code</th>
                      <th className="text-left">Name</th>
                      <th className="text-left">Category</th>
                      <th className="text-left">Qty</th>
                      <th className="text-left">Price</th>
                      <th className="text-left">Supplier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, index) => (
                      <tr key={product.productCode} style={{ animationDelay: `${index * 0.05}s` }}>
                        <td>
                          <span className="row-number">{product.productCode.substring(0, 2).toUpperCase()}</span>
                          <span className="ml-2">{product.productCode}</span>
                        </td>
                        <td className="font-medium">{product.productName}</td>
                        <td>
                          <span className="badge badge-blue">{product.category}</span>
                        </td>
                        <td>{product.quantityInStock}</td>
                        <td className="font-semibold text-green-600">
                          ${parseFloat(product.unitPrice).toFixed(2)}
                        </td>
                        <td className="text-gray-600">{product.supplierName}</td>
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

export default Products;