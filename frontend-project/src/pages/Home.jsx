import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../App.css';

const Home = () => {
  return (
    <Layout>
      <div className="page-container">
        {/* Hero Section */}
        <div className="hero-section mb-8">
          <div className="text-center py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">
              Welcome to <span className="gradient-text">StockHub SMS</span>
            </h1>
            <p className="text-lg text-gray-600 animate-fade-in-up stagger-1">
              Streamlining Your Inventory Operations with Modern Solutions
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {/* Products Card */}
          <div className="stat-card stat-card-blue">
            <div className="flex items-center justify-between">
              <div>
                <p className="stat-label">Products</p>
                <p className="stat-value mt-2">Manage</p>
              </div>
              <div className="stat-icon w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Warehouses Card */}
          <div className="stat-card stat-card-green">
            <div className="flex items-center justify-between">
              <div>
                <p className="stat-label">Warehouses</p>
                <p className="stat-value mt-2">Track</p>
              </div>
              <div className="stat-icon w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Transactions Card */}
          <div className="stat-card stat-card-yellow">
            <div className="flex items-center justify-between">
              <div>
                <p className="stat-label">Transactions</p>
                <p className="stat-value mt-2">Monitor</p>
              </div>
              <div className="stat-icon w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Reports Card */}
          <div className="stat-card stat-card-purple">
            <div className="flex items-center justify-between">
              <div>
                <p className="stat-label">Reports</p>
                <p className="stat-value mt-2">Analyze</p>
              </div>
              <div className="stat-icon w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions and Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
            <div className="quick-actions-grid">
              <Link to="/products" className="action-btn action-btn-blue">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Add Product
              </Link>
              <Link to="/warehouses" className="action-btn action-btn-green">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Add Warehouse
              </Link>
              <Link to="/transactions" className="action-btn action-btn-yellow">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                New Transaction
              </Link>
              <Link to="/reports" className="action-btn action-btn-purple">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Reports
              </Link>
            </div>
          </div>

          {/* System Features */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-6">System Features</h3>
            <ul className="features-list">
              <li className="feature-item">
                <div className="feature-check bg-green-100">
                  <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Product Management</span>
              </li>
              <li className="feature-item">
                <div className="feature-check bg-green-100">
                  <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Warehouse Tracking</span>
              </li>
              <li className="feature-item">
                <div className="feature-check bg-green-100">
                  <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Stock In/Out Transactions</span>
              </li>
              <li className="feature-item">
                <div className="feature-check bg-green-100">
                  <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Daily, Weekly & Monthly Reports</span>
              </li>
              <li className="feature-item">
                <div className="feature-check bg-green-100">
                  <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Real-time Stock Availability</span>
              </li>
              <li className="feature-item">
                <div className="feature-check bg-green-100">
                  <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Secure User Authentication</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Getting Started Info Box */}
        <div className="info-box">
          <div className="flex items-start gap-4">
            <div className="info-box-icon flex-shrink-0">
              <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Getting Started</h3>
              <ol>
                <li>Add your products in the Products section</li>
                <li>Add your warehouses in the Warehouses section</li>
                <li>Record stock movements in the Transactions section</li>
                <li>View comprehensive reports in the Reports section</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
