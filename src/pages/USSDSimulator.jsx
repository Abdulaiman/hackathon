import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, ArrowLeft, Home } from 'lucide-react';
import './USSDSimulator.css';

const USSDSimulator = () => {
  const [screen, setScreen] = useState('main');
  const [history, setHistory] = useState([]);

  const screens = {
    main: {
      title: '*384*44#',
      options: [
        { id: '1', label: "Today's Promo", next: 'promo' },
        { id: '2', label: 'Loyalty Points', next: 'loyalty' },
        { id: '3', label: 'Order Shawarma', next: 'order' },
        { id: '4', label: 'Contact Store', next: 'contact' }
      ]
    },
    promo: {
      title: "Today's Special Offer",
      message: "🎉 Flash Sale!\n\nGet 20% OFF all Chicken Shawarma orders today!\n\nUse code: SMART20\nValid until 11:59 PM",
      options: [
        { id: '1', label: 'Order Now', next: 'order' },
        { id: '2', label: 'Share with Friend', next: 'share' },
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    loyalty: {
      title: 'Your Loyalty Points',
      message: "⭐ Chioma Okonkwo\n\nCurrent Points: 450\nStatus: Gold Member\n\nNext Reward:\nFree meal at 500 points!\nYou're only 50 points away! 🎁",
      options: [
        { id: '1', label: 'Redeem Points', next: 'redeem' },
        { id: '2', label: 'View History', next: 'history' },
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    order: {
      title: 'Quick Order',
      options: [
        { id: '1', label: 'Chicken Shawarma - ₦2,500', next: 'confirm_chicken' },
        { id: '2', label: 'Beef Shawarma - ₦2,800', next: 'confirm_beef' },
        { id: '3', label: 'Veg Shawarma - ₦2,200', next: 'confirm_veg' },
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    contact: {
      title: 'Contact Information',
      message: "📞 Call Us: +234 801 234 5678\n📧 Email: hello@smartreach.com\n📍 Location: Lagos, Nigeria\n\n⏰ Open Daily\n9:00 AM - 10:00 PM",
      options: [
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    confirm_chicken: {
      title: 'Order Confirmation',
      message: "✅ Order Placed!\n\nChicken Shawarma x1\nPrice: ₦2,500\n\n+25 Loyalty Points earned!\n\nDelivery in 30 minutes\nTrack your order via SMS",
      options: [
        { id: '1', label: 'Order More', next: 'order' },
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    confirm_beef: {
      title: 'Order Confirmation',
      message: "✅ Order Placed!\n\nBeef Shawarma x1\nPrice: ₦2,800\n\n+28 Loyalty Points earned!\n\nDelivery in 30 minutes\nTrack your order via SMS",
      options: [
        { id: '1', label: 'Order More', next: 'order' },
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    confirm_veg: {
      title: 'Order Confirmation',
      message: "✅ Order Placed!\n\nVeg Shawarma x1\nPrice: ₦2,200\n\n+22 Loyalty Points earned!\n\nDelivery in 30 minutes\nTrack your order via SMS",
      options: [
        { id: '1', label: 'Order More', next: 'order' },
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    share: {
      title: 'Invite Sent!',
      message: "📤 Promo shared!\n\nYour friend will receive:\n'Get 20% OFF at SmartReach!'\n\nYou'll earn 50 bonus points when they order! 🎁",
      options: [
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    redeem: {
      title: 'Redeem Points',
      message: "🎁 Available Rewards:\n\n200 pts - Free Drink\n350 pts - 10% Discount\n500 pts - Free Meal\n\nYour balance: 450 points\nKeep earning! 💪",
      options: [
        { id: '1', label: 'Redeem Free Drink', next: 'redeemed' },
        { id: '2', label: 'Redeem 10% OFF', next: 'redeemed' },
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    redeemed: {
      title: '✨ Reward Claimed!',
      message: "Congratulations!\n\nYour reward is ready.\nShow this SMS to our staff.\n\nCode: SMRT-2845\nValid: 7 days",
      options: [
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    },
    history: {
      title: 'Points History',
      message: "📊 Recent Activity:\n\n+25 pts - Order (Nov 28)\n+28 pts - Order (Nov 27)\n+50 pts - Referral (Nov 25)\n-200 pts - Redeemed (Nov 24)\n\nTotal Earned: 1,250 pts",
      options: [
        { id: '0', label: 'Main Menu', next: 'main' }
      ]
    }
  };

  const currentScreen = screens[screen];

  const handleOption = (next) => {
    setHistory([...history, screen]);
    setScreen(next);
  };

  const goBack = () => {
    if (history.length > 0) {
      const previousScreen = history[history.length - 1];
      setScreen(previousScreen);
      setHistory(history.slice(0, -1));
    } else {
      setScreen('main');
    }
  };

  const resetToMain = () => {
    setScreen('main');
    setHistory([]);
  };

  return (
    <div className="ussd-page">
      <div className="container">
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="header-content">
            <div className="header-icon">
              <Smartphone size={32} />
            </div>
            <div>
              <h1>USSD Simulator</h1>
              <p>Experience how customers interact with your business via USSD</p>
            </div>
          </div>
        </motion.div>

        <div className="ussd-container">
          <div className="ussd-info">
            <div className="info-card glass-card">
              <h3>🌍 What is USSD?</h3>
              <p>
                USSD (Unstructured Supplementary Service Data) allows customers to access 
                your services by dialing a short code - no smartphone or internet required!
              </p>
              <div className="info-stats">
                <div className="info-stat">
                  <div className="stat-number gradient-text">98%</div>
                  <div className="stat-text">Mobile Penetration</div>
                </div>
                <div className="info-stat">
                  <div className="stat-number gradient-text">0MB</div>
                  <div className="stat-text">Data Required</div>
                </div>
                <div className="info-stat">
                  <div className="stat-number gradient-text">24/7</div>
                  <div className="stat-text">Availability</div>
                </div>
              </div>
            </div>

            <div className="info-card glass-card">
              <h3>✨ Try the Demo</h3>
              <p>
                Click through the options to see how a customer would:
              </p>
              <ul className="feature-list">
                <li>View today's special offers</li>
                <li>Check loyalty points balance</li>
                <li>Place orders instantly</li>
                <li>Contact your business</li>
              </ul>
            </div>
          </div>

          <div className="phone-simulator">
            <div className="phone-frame">
              {/* Phone Notch */}
              <div className="phone-notch"></div>
              
              {/* Phone Screen */}
              <div className="phone-screen">
                <div className="status-bar">
                  <span>9:41</span>
                  <div className="status-icons">
                    <span>📶</span>
                    <span>🔋</span>
                  </div>
                </div>

                <div className="ussd-content">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={screen}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="ussd-screen"
                    >
                      <div className="screen-header">
                        <h2>{currentScreen.title}</h2>
                      </div>

                      {currentScreen.message && (
                        <div className="screen-message">
                          {currentScreen.message}
                        </div>
                      )}

                      <div className="screen-options">
                        {currentScreen.options.map((option, index) => (
                          <motion.button
                            key={option.id}
                            className="ussd-option"
                            onClick={() => handleOption(option.next)}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <span className="option-number">{option.id}</span>
                            <span className="option-label">{option.label}</span>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="phone-controls">
                  <button 
                    className="control-btn" 
                    onClick={goBack}
                    disabled={history.length === 0 && screen === 'main'}
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <button className="control-btn control-btn-home" onClick={resetToMain}>
                    <Home size={20} />
                  </button>
                </div>
              </div>

              {/* Phone Home Button */}
              <div className="phone-home-indicator"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default USSDSimulator;
