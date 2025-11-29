import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Zap, Users, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Landing.css';

const Landing = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Marketing',
      description: 'Generate personalized SMS campaigns with advanced AI that understands your customers.'
    },
    {
      icon: Zap,
      title: 'USSD Integration',
      description: 'Engage customers via USSD menus - no internet required, works on any phone.'
    },
    {
      icon: Users,
      title: 'Customer Insights',
      description: 'Track loyalty points, purchase history, and customer behavior in real-time.'
    },
    {
      icon: TrendingUp,
      title: 'Boost Retention',
      description: 'Increase repeat purchases with targeted offers and loyalty rewards.'
    }
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Customer Engages',
      description: 'Customers dial your USSD code or make a purchase'
    },
    {
      step: '02',
      title: 'AI Analyzes',
      description: 'Our AI tracks behavior and identifies opportunities'
    },
    {
      step: '03',
      title: 'Smart Campaigns',
      description: 'Send personalized messages at the perfect time'
    },
    {
      step: '04',
      title: 'Customers Return',
      description: 'Watch your retention rate and revenue grow'
    }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>AI + USSD + SMS Marketing</span>
          </div>
          
          <h1 className="hero-title">
            Transform Your <span className="gradient-text">Customer Retention</span> with AI
          </h1>
          
          <p className="hero-subtitle">
            SmartReach empowers African SMEs to connect with customers through USSD, SMS, 
            and intelligent AI-driven campaigns. No internet required for your customers.
          </p>
          
          <div className="hero-cta">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              <span>Try Live Demo</span>
              <ArrowRight size={20} />
            </Link>
            <Link to="/ussd" className="btn btn-secondary btn-lg">
              Test USSD Simulator
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-value gradient-text">98%</div>
              <div className="stat-label">USSD Reach</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-value gradient-text">3x</div>
              <div className="stat-label">More Engagement</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-value gradient-text">45%</div>
              <div className="stat-label">Higher Retention</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="section problem-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>The Challenge African SMEs Face</h2>
            <p>Most small businesses struggle to retain customers due to limited engagement tools</p>
          </motion.div>

          <div className="problem-grid">
            <div className="problem-card glass-card">
              <h3>❌ High Customer Churn</h3>
              <p>Customers buy once and never return</p>
            </div>
            <div className="problem-card glass-card">
              <h3>❌ Manual Marketing</h3>
              <p>Time-consuming, inconsistent outreach</p>
            </div>
            <div className="problem-card glass-card">
              <h3>❌ No Customer Data</h3>
              <p>Missing insights on behavior and preferences</p>
            </div>
            <div className="problem-card glass-card">
              <h3>❌ Limited Reach</h3>
              <p>Can't engage customers without smartphones</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section solution-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Our Solution: SmartReach</h2>
            <p>A complete customer retention system designed for African markets</p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                className="feature-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="feature-icon">
                  <feature.icon size={24} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section how-it-works-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>How It Works</h2>
            <p>Four simple steps to boost your customer retention</p>
          </motion.div>

          <div className="steps-container">
            {howItWorks.map((item, index) => (
              <motion.div 
                key={index}
                className="step-card"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="step-number">{item.step}</div>
                <div className="step-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="step-connector"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <motion.div 
          className="cta-card glass-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Transform Your Business?</h2>
          <p>Explore our interactive demo and see SmartReach in action</p>
          <div className="cta-buttons">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              <Sparkles size={20} />
              <span>Explore Dashboard</span>
            </Link>
            <Link to="/ussd" className="btn btn-secondary btn-lg">
              Try USSD Demo
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Landing;
