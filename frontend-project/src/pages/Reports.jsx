import { useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import '../App.css';

const DATE_TABS = ['stock-in', 'stock-out', 'daily', 'weekly', 'monthly'];

const tabs = [
  { id: 'available-stock', label: 'Available Stock' },
  { id: 'stock-in', label: 'Stock In' },
  { id: 'stock-out', label: 'Stock Out' },
  { id: 'daily', label: 'Daily Report' },
  { id: 'weekly', label: 'Weekly Report' },
  { id: 'monthly', label: 'Monthly Report' },
];

const today = new Date().toISOString().split('T')[0];

const Reports = () => {
  const [activeTab, setActiveTab] = useState('available-stock');
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [searched, setSearched] = useState(false);

  const fetchReport = async (type, start, end) => {
    setLoading(true);
    setError('');
    setReportData([]);
    try {
      const params = start && end ? { startDate: start, endDate: end } : {};
      const response = await axios.get(`http://localhost:5000/api/reports/${type}`, { params });
      setReportData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch report data');
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setReportData([]);
    setError('');
    setStartDate('');
    setEndDate('');
    setSearched(false);
    if (!DATE_TABS.includes(tabId)) fetchReport(tabId, null, null);
  };

  const handleSearch = () => {
    if (!startDate || !endDate) return;
    if (startDate > endDate) { setError('Start date cannot be after end date'); return; }
    fetchReport(activeTab, startDate, endDate);
  };

  const needsDate = DATE_TABS.includes(activeTab);

  const renderTable = () => {
    switch (activeTab) {
      case 'available-stock':
        return (
          <div className="table-wrapper">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Code</th><th>Name</th><th>Category</th>
                  <th>Initial Qty</th><th>Stock In</th><th>Stock Out</th>
                  <th>Current Stock</th><th>Unit Price</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((item, i) => (
                  <tr key={item.productCode} style={{ animationDelay: `${i * 0.05}s` }}>
                    <td>{item.productCode}</td>
                    <td className="font-medium">{item.productName}</td>
                    <td><span className="badge badge-blue">{item.category}</span></td>
                    <td>{item.quantityInStock}</td>
                    <td className="text-green-600 font-semibold">+{item.totalIn || 0}</td>
                    <td className="text-red-600 font-semibold">-{item.totalOut || 0}</td>
                    <td className="font-bold">{item.currentStock}</td>
                    <td>${parseFloat(item.unitPrice).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'stock-in':
      case 'stock-out':
        return (
          <div className="table-wrapper">
            <table className="modern-table">
              <thead>
                <tr><th>Date</th><th>Product</th><th>Warehouse</th><th>Quantity</th></tr>
              </thead>
              <tbody>
                {reportData.map((item, i) => (
                  <tr key={i} style={{ animationDelay: `${i * 0.05}s` }}>
                    <td>{new Date(item.transactionDate).toLocaleDateString()}</td>
                    <td className="font-medium">{item.productName}</td>
                    <td><span className="badge badge-green">{item.warehouseName}</span></td>
                    <td className="font-semibold">{item.quantityMoved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'daily':
        return (
          <div className="table-wrapper">
            <table className="modern-table">
              <thead>
                <tr><th>Date</th><th>Stock In</th><th>Stock Out</th><th>Net Movement</th><th>Transactions</th></tr>
              </thead>
              <tbody>
                {reportData.map((item, i) => (
                  <tr key={i}>
                    <td className="font-medium">{new Date(item.date).toLocaleDateString()}</td>
                    <td className="text-green-600 font-semibold">+{item.totalIn || 0}</td>
                    <td className="text-red-600 font-semibold">-{item.totalOut || 0}</td>
                    <td className="font-bold">{(item.totalIn || 0) - (item.totalOut || 0)}</td>
                    <td className="text-gray-600">{item.totalTransactions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'weekly':
        return (
          <div className="table-wrapper">
            <table className="modern-table">
              <thead>
                <tr><th>Week</th><th>From</th><th>To</th><th>Stock In</th><th>Stock Out</th><th>Net Movement</th><th>Transactions</th></tr>
              </thead>
              <tbody>
                {reportData.map((item, i) => (
                  <tr key={i}>
                    <td className="font-medium">Week {item.week}, {item.year}</td>
                    <td>{new Date(item.weekStart).toLocaleDateString()}</td>
                    <td>{new Date(item.weekEnd).toLocaleDateString()}</td>
                    <td className="text-green-600 font-semibold">+{item.totalIn || 0}</td>
                    <td className="text-red-600 font-semibold">-{item.totalOut || 0}</td>
                    <td className="font-bold">{(item.totalIn || 0) - (item.totalOut || 0)}</td>
                    <td className="text-gray-600">{item.totalTransactions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'monthly':
        return (
          <div className="table-wrapper">
            <table className="modern-table">
              <thead>
                <tr><th>Month</th><th>Stock In</th><th>Stock Out</th><th>Net Movement</th><th>Transactions</th></tr>
              </thead>
              <tbody>
                {reportData.map((item, i) => (
                  <tr key={i}>
                    <td className="font-medium">{item.year}-{String(item.month).padStart(2, '0')}</td>
                    <td className="text-green-600 font-semibold">+{item.totalIn || 0}</td>
                    <td className="text-red-600 font-semibold">-{item.totalOut || 0}</td>
                    <td className="font-bold">{(item.totalIn || 0) - (item.totalOut || 0)}</td>
                    <td className="text-gray-600">{item.totalTransactions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Stock Reports</h2>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Date range picker */}
        {needsDate && (
          <div className="flex flex-wrap items-end gap-4 mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">Start Date</label>
              <input
                type="date"
                value={startDate}
                max={endDate || today}
                onChange={(e) => setStartDate(e.target.value)}
                className="form-input w-auto"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">End Date</label>
              <input
                type="date"
                value={endDate}
                min={startDate}
                max={today}
                onChange={(e) => setEndDate(e.target.value)}
                className="form-input w-auto"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={!startDate || !endDate || loading}
              className="btn-submit px-6 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
            {searched && (
              <button
                onClick={() => { setStartDate(''); setEndDate(''); setReportData([]); setSearched(false); setError(''); }}
                className="px-4 py-2 text-sm rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
              >
                Clear
              </button>
            )}
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="text-center py-12">
            <div className="spinner mx-auto mb-4"></div>
            <p className="text-gray-600">Loading report data...</p>
          </div>
        ) : error ? (
          <div className="notification notification-error">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        ) : needsDate && !searched ? (
          <div className="empty-state">
            <div className="empty-state-icon">📅</div>
            <p className="empty-state-text">Select a date range to view the report</p>
            <p className="empty-state-subtext">Pick a start date and end date, then click Search.</p>
          </div>
        ) : reportData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <p className="empty-state-text">No report found</p>
            <p className="empty-state-subtext">
              No transactions found between <strong>{startDate}</strong> and <strong>{endDate}</strong>.
            </p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-3">
              Showing results from <strong>{startDate}</strong> to <strong>{endDate}</strong>
            </p>
            <div className="overflow-x-auto">{renderTable()}</div>
          </>
        )}

        {/* Summary Cards for Available Stock */}
        {activeTab === 'available-stock' && reportData.length > 0 && (
          <div className="mt-6 stats-grid">
            <div className="stat-card stat-card-blue">
              <div>
                <p className="stat-label">Total Products</p>
                <p className="stat-value mt-2">{reportData.length}</p>
              </div>
            </div>
            <div className="stat-card stat-card-green">
              <div>
                <p className="stat-label">Total Stock Value</p>
                <p className="stat-value mt-2">
                  ${reportData.reduce((sum, item) => sum + item.currentStock * parseFloat(item.unitPrice), 0)
                    .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>
            <div className="stat-card stat-card-yellow">
              <div>
                <p className="stat-label">Low Stock Items</p>
                <p className="stat-value mt-2">{reportData.filter(i => i.currentStock < 10).length}</p>
              </div>
            </div>
            <div className="stat-card stat-card-purple">
              <div>
                <p className="stat-label">Out of Stock</p>
                <p className="stat-value mt-2">{reportData.filter(i => i.currentStock === 0).length}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Reports;
