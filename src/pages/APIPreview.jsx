import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Copy, CheckCircle } from 'lucide-react';
import './APIPreview.css';

const APIPreview = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyCode = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const codeExamples = [
    {
      title: 'Send SMS via Africa\'s Talking',
      language: 'javascript',
      code: `// Initialize the SDK
const AfricasTalking = require('africastalking')({
  apiKey: 'YOUR_API_KEY',
  username: 'YOUR_USERNAME'
});

const sms = AfricasTalking.SMS;

// Send personalized SMS
const sendMessage = async () => {
  const result = await sms.send({
    to: ['+2348012345678'],
    message: "Hi Chioma! 🎉 You've earned 50 bonus points!",
    from: 'SmartReach'
  });
  
  console.log(result);
};

sendMessage();`
    },
    {
      title: 'Create USSD Session',
      language: 'javascript',
      code: `// USSD Callback Endpoint
app.post('/ussd', (req, res) => {
  const { sessionId, serviceCode, phoneNumber, text } = req.body;
  
  let response = '';
  
  if (text === '') {
    // Main menu
    response = \`CON Welcome to SmartReach
1. Today's Promo
2. Loyalty Points
3. Order Shawarma
4. Contact Store\`;
  } else if (text === '1') {
    // Show promo
    response = \`END 🎉 Flash Sale!
Get 20% OFF all orders today!
Use code: SMART20\`;
  }
  
  res.set('Content-Type', 'text/plain');
  res.send(response);
});`
    },
    {
      title: 'Track Customer Points',
      language: 'javascript',
      code: `// Update loyalty points after purchase
const updateLoyaltyPoints = async (customerId, purchaseAmount) => {
  const points = Math.floor(purchaseAmount / 100);
  
  await db.customers.updateOne(
    { id: customerId },
    { 
      $inc: { loyaltyPoints: points },
      $set: { lastOrderDate: new Date() }
    }
  );
  
  // Send confirmation SMS
  await sendSMS({
    to: customer.phone,
    message: \`Order confirmed! You earned \${points} points.\`
  });
  
  return points;
};`
    },
    {
      title: 'AI Message Generation',
      language: 'python',
      code: `# AI-powered message generation
import openai

def generate_marketing_message(customer):
    prompt = f"""
    Generate a personalized SMS for {customer['name']}:
    - Loyalty Points: {customer['points']}
    - Last Order: {customer['last_order']}
    - Total Spent: {customer['total_spent']}
    
    Make it friendly, engaging, and include an offer.
    """
    
    response = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=100
    )
    
    return response.choices[0].message.content`
    },
    {
      title: 'Webhook for Delivery Reports',
      language: 'javascript',
      code: `// Handle SMS delivery reports
app.post('/delivery-report', (req, res) => {
  const { id, phoneNumber, status, failureReason } = req.body;
  
  // Update message status in database
  await db.smsLogs.updateOne(
    { messageId: id },
    { 
      $set: { 
        status: status,
        deliveredAt: new Date(),
        failureReason: failureReason || null
      }
    }
  );
  
  console.log(\`Message \${id} to \${phoneNumber}: \${status}\`);
  res.sendStatus(200);
});`
    }
  ];

  return (
    <div className="api-preview-page">
      <div className="container">
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="header-content">
            <div className="header-icon">
              <Code size={32} />
            </div>
            <div>
              <h1>API Preview</h1>
              <p>Example code for integrating SmartReach with your backend</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="api-info glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2>🛠️ Backend Integration</h2>
          <p>
            These are the APIs and services we would integrate if this were a production system. 
            All examples below are <strong>visual demonstrations only</strong> - no actual API calls are made in this demo.
          </p>
          <div className="api-services">
            <div className="service-badge">Africa's Talking SMS API</div>
            <div className="service-badge">Africa's Talking USSD API</div>
            <div className="service-badge">OpenAI GPT-4 API</div>
            <div className="service-badge">MongoDB Database</div>
          </div>
        </motion.div>

        <div className="code-examples">
          {codeExamples.map((example, index) => (
            <motion.div 
              key={index}
              className="code-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <div className="code-header">
                <h3>{example.title}</h3>
                <button 
                  className="btn-copy"
                  onClick={() => copyCode(example.code, index)}
                >
                  {copiedIndex === index ? (
                    <>
                      <CheckCircle size={16} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="code-block">
                <code className={`language-${example.language}`}>
                  {example.code}
                </code>
              </pre>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="integration-note glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3>📚 Next Steps for Production</h3>
          <ul>
            <li>Sign up for <a href="https://africastalking.com" target="_blank" rel="noopener noreferrer">Africa's Talking</a> account</li>
            <li>Set up Node.js/Python backend server</li>
            <li>Configure MongoDB or PostgreSQL database</li>
            <li>Integrate OpenAI API for AI-powered messages</li>
            <li>Deploy to cloud (AWS, Google Cloud, or Azure)</li>
            <li>Set up webhook endpoints for SMS delivery reports</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default APIPreview;
