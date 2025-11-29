import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Loader2, CheckCircle } from 'lucide-react';
import { messageTemplates, customers } from '../data/mockData';
import './AIEngine.css';

const AIEngine = () => {
  const [generating, setGenerating] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);
  const [campaignGoal, setCampaignGoal] = useState('');
  const [sent, setSent] = useState(false);

  const generateMessage = () => {
    setGenerating(true);
    setSent(false);
    
    // Simulate AI generation delay
    setTimeout(() => {
      const template = messageTemplates[Math.floor(Math.random() * messageTemplates.length)];
      const message = template
        .replace('{name}', selectedCustomer.name.split(' ')[0])
        .replace('{points}', selectedCustomer.loyaltyPoints);
      
      setGeneratedMessage(message);
      setGenerating(false);
    }, 2000);
  };

  const handleSendMessage = () => {
    setSent(true);
    // In a real app, this would update the SMS log
    setTimeout(() => {
      setSent(false);
    }, 3000);
  };

  return (
    <div className="ai-engine-page">
      <div className="container">
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="header-content">
            <div className="header-icon">
              <Sparkles size={32} />
            </div>
            <div>
              <h1>AI Marketing Engine</h1>
              <p>Generate personalized SMS campaigns with intelligent AI</p>
            </div>
          </div>
        </motion.div>

        <div className="ai-content-grid">
          {/* Input Section */}
          <div className="input-section">
            <motion.div 
              className="input-card glass-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2>Campaign Setup</h2>
              
              <div className="form-group">
                <label>Select Customer</label>
                <select 
                  className="form-select"
                  value={selectedCustomer.id}
                  onChange={(e) => {
                    const customer = customers.find(c => c.id === parseInt(e.target.value));
                    setSelectedCustomer(customer);
                  }}
                >
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} ({customer.loyaltyPoints} pts)
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Campaign Goal (Optional)</label>
                <textarea 
                  className="form-textarea"
                  placeholder="e.g., Promote weekend special, Re-engage inactive customers, Announce new menu..."
                  value={campaignGoal}
                  onChange={(e) => setCampaignGoal(e.target.value)}
                  rows={4}
                />
              </div>

              <button 
                className="btn btn-primary btn-full"
                onClick={generateMessage}
                disabled={generating}
              >
                {generating ? (
                  <>
                    <Loader2 size={20} className="spinner" />
                    <span>AI is Thinking...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    <span>Generate AI Message</span>
                  </>
                )}
              </button>
            </motion.div>

            <motion.div 
              className="info-card glass-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3>🧠 How AI Works</h3>
              <p>
                Our AI analyzes customer data including:
              </p>
              <ul className="feature-list">
                <li>Purchase history & frequency</li>
                <li>Loyalty points balance</li>
                <li>Last interaction date</li>
                <li>Spending patterns</li>
              </ul>
              <p>
                Messages are personalized to maximize engagement and conversion rates.
              </p>
            </motion.div>
          </div>

          {/* Output Section */}
          <div className="output-section">
            <motion.div 
              className="preview-card glass-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2>Generated Message</h2>
              
              <div className="customer-preview">
                <div className="customer-avatar-lg">{selectedCustomer.avatar}</div>
                <div className="customer-details">
                  <div className="customer-name-lg">{selectedCustomer.name}</div>
                  <div className="customer-phone-lg">{selectedCustomer.phone}</div>
                  <div className="customer-stats">
                    <span className="stat-pill">
                      {selectedCustomer.loyaltyPoints} pts
                    </span>
                    <span className="stat-pill">
                      ₦{selectedCustomer.totalSpent.toLocaleString()} spent
                    </span>
                  </div>
                </div>
              </div>

              <div className="message-preview">
                {generating ? (
                  <div className="generating-state">
                    <Loader2 size={40} className="spinner" />
                    <p>AI is crafting the perfect message...</p>
                  </div>
                ) : generatedMessage ? (
                  <motion.div 
                    className="message-content"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="message-bubble">
                      {generatedMessage}
                    </div>
                    <div className="message-meta">
                      <span>Generated by AI ✨</span>
                      <span>{generatedMessage.length} characters</span>
                    </div>
                  </motion.div>
                ) : (
                  <div className="empty-state">
                    <Sparkles size={48} />
                    <p>Click "Generate AI Message" to create a personalized campaign</p>
                  </div>
                )}
              </div>

              {generatedMessage && !generating && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="action-buttons"
                >
                  <button 
                    className="btn btn-primary btn-full"
                    onClick={handleSendMessage}
                    disabled={sent}
                  >
                    {sent ? (
                      <>
                        <CheckCircle size={20} />
                        <span>Message Sent!</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                  <button 
                    className="btn btn-secondary btn-full"
                    onClick={generateMessage}
                  >
                    <Sparkles size={20} />
                    <span>Regenerate</span>
                  </button>
                </motion.div>
              )}

              {sent && (
                <motion.div 
                  className="success-banner"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle size={20} />
                  <span>Message added to SMS queue! Check the SMS Logs page.</span>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIEngine;
