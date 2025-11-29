import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, CheckCircle, Clock, XCircle, Filter } from 'lucide-react';
import { smsLogs } from '../data/mockData';
import './SMSLogs.css';

const SMSLogs = () => {
  const getStatusIcon = (status) => {
    switch(status.toLowerCase()) {
      case 'delivered':
        return <CheckCircle size={16} className="status-icon status-success" />;
      case 'pending':
        return <Clock size={16} className="status-icon status-warning" />;
      case 'failed':
        return <XCircle size={16} className="status-icon status-danger" />;
      default:
        return null;
    }
  };

  const getStatusClass = (status) => {
    switch(status.toLowerCase()) {
      case 'delivered':
        return 'badge-success';
      case 'pending':
        return 'badge-warning';
      case 'failed':
        return 'badge-danger';
      default:
        return '';
    }
  };

  return (
    <div className="sms-logs-page">
      <div className="container">
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="header-content">
            <div className="header-icon">
              <MessageSquare size={32} />
            </div>
            <div>
              <h1>SMS Logs</h1>
              <p>Track all sent marketing messages and their delivery status</p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="logs-stats">
          <div className="stat-box glass-card">
            <div className="stat-value gradient-text">{smsLogs.length}</div>
            <div className="stat-label">Total Messages</div>
          </div>
          <div className="stat-box glass-card">
            <div className="stat-value" style={{color: 'var(--success)'}}>
              {smsLogs.filter(log => log.status === 'Delivered').length}
            </div>
            <div className="stat-label">Delivered</div>
          </div>
          <div className="stat-box glass-card">
            <div className="stat-value" style={{color: 'var(--warning)'}}>0</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-box glass-card">
            <div className="stat-value" style={{color: 'var(--danger)'}}>0</div>
            <div className="stat-label">Failed</div>
          </div>
        </div>

        {/* Logs Table */}
        <motion.div 
          className="logs-table-section glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="table-header">
            <h2>Message History</h2>
            <button className="btn btn-secondary btn-sm">
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>

          <div className="table-container">
            <table className="logs-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone Number</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {smsLogs.map((log, index) => (
                  <motion.tr 
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                  >
                    <td>
                      <div className="customer-cell">
                        <div className="customer-avatar-sm">
                          {log.customerName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="customer-name">{log.customerName}</span>
                      </div>
                    </td>
                    <td className="phone-cell">{log.phone}</td>
                    <td className="message-cell">
                      <div className="message-preview">{log.message}</div>
                    </td>
                    <td>
                      <span className={`badge ${getStatusClass(log.status)}`}>
                        {getStatusIcon(log.status)}
                        {log.status}
                      </span>
                    </td>
                    <td className="timestamp-cell">{log.timestamp}</td>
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

export default SMSLogs;
