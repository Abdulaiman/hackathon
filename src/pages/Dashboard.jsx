import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  DollarSign, 
  Gift, 
  MessageSquare, 
  TrendingUp,
  Phone,
  Calendar,
  Award
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { customers, analyticsData } from '../data/mockData';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    {
      icon: Users,
      label: 'Total Customers',
      value: analyticsData.totalCustomers,
      change: '+12%',
      positive: true
    },
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: `₦${(analyticsData.totalRevenue / 1000).toFixed(0)}K`,
      change: '+23%',
      positive: true
    },
    {
      icon: Gift,
      label: 'Avg. Loyalty Points',
      value: analyticsData.averageLoyaltyPoints,
      change: '+8%',
      positive: true
    },
    {
      icon: MessageSquare,
      label: 'Messages Sent',
      value: analyticsData.messagesSent,
      change: '+45%',
      positive: true
    }
  ];

  return (
    <div className="dashboard-page">
      <div className="container">
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="header-content">
            <div className="header-icon">
              <TrendingUp size={32} />
            </div>
            <div>
              <h1>Business Dashboard</h1>
              <p>Track your customer engagement and business growth</p>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="stat-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="stat-header">
                <div className="stat-icon">
                  <stat.icon size={24} />
                </div>
                <span className={`stat-change ${stat.positive ? 'stat-positive' : 'stat-negative'}`}>
                  {stat.change}
                </span>
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Sales Chart */}
        <motion.div 
          className="chart-section glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="chart-header">
            <h2>Revenue Overview</h2>
            <p>Monthly revenue trend (Last 6 months)</p>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData.salesData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="month" 
                  stroke="#a0a0b8"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#a0a0b8"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `₦${value/1000}K`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1a1a2e',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value) => [`₦${value.toLocaleString()}`, 'Revenue']}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#667eea" 
                  strokeWidth={3}
                  fill="url(#colorRevenue)"
                  dot={{ fill: '#667eea', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Customers Table */}
        <motion.div 
          className="customers-section glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="table-header">
            <h2>Recent Customers</h2>
            <p>Your top engaged customers</p>
          </div>
          
          <div className="table-container">
            <table className="customers-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th><Phone size={16} /> Phone</th>
                  <th><Award size={16} /> Points</th>
                  <th><Calendar size={16} /> Last Order</th>
                  <th><DollarSign size={16} /> Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer, index) => (
                  <motion.tr 
                    key={customer.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                  >
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">{customer.avatar}</div>
                        <span className="customer-name">{customer.name}</span>
                      </div>
                    </td>
                    <td className="customer-phone">{customer.phone}</td>
                    <td>
                      <span className="points-badge">
                        {customer.loyaltyPoints} pts
                      </span>
                    </td>
                    <td className="customer-date">{customer.lastOrderDate}</td>
                    <td className="customer-spent">
                      ₦{customer.totalSpent.toLocaleString()}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
