// Mock Customer Data
export const customers = [
  {
    id: 1,
    name: "Chioma Okonkwo",
    phone: "+2348012345678",
    loyaltyPoints: 450,
    lastOrderDate: "2025-11-28",
    totalSpent: 25000,
    avatar: "CO"
  },
  {
    id: 2,
    name: "Kwame Mensah",
    phone: "+233244123456",
    loyaltyPoints: 320,
    lastOrderDate: "2025-11-27",
    totalSpent: 18500,
    avatar: "KM"
  },
  {
    id: 3,
    name: "Amina Diallo",
    phone: "+221771234567",
    loyaltyPoints: 780,
    lastOrderDate: "2025-11-29",
    totalSpent: 42000,
    avatar: "AD"
  },
  {
    id: 4,
    name: "Ibrahim Keita",
    phone: "+2348098765432",
    loyaltyPoints: 150,
    lastOrderDate: "2025-11-25",
    totalSpent: 8900,
    avatar: "IK"
  },
  {
    id: 5,
    name: "Fatima Hassan",
    phone: "+254712345678",
    loyaltyPoints: 620,
    lastOrderDate: "2025-11-28",
    totalSpent: 34500,
    avatar: "FH"
  },
  {
    id: 6,
    name: "Kofi Asante",
    phone: "+233201234567",
    loyaltyPoints: 290,
    lastOrderDate: "2025-11-26",
    totalSpent: 15200,
    avatar: "KA"
  },
  {
    id: 7,
    name: "Aisha Mohammed",
    phone: "+2347012345678",
    loyaltyPoints: 510,
    lastOrderDate: "2025-11-29",
    totalSpent: 28700,
    avatar: "AM"
  },
  {
    id: 8,
    name: "Yaw Osei",
    phone: "+233541234567",
    loyaltyPoints: 380,
    lastOrderDate: "2025-11-27",
    totalSpent: 21000,
    avatar: "YO"
  }
];

// Mock SMS Logs
export const smsLogs = [
  {
    id: 1,
    customerName: "Chioma Okonkwo",
    phone: "+2348012345678",
    message: "Hi Chioma! 🎉 You've earned 50 bonus points! Get 20% off your next shawarma today only!",
    status: "Delivered",
    timestamp: "2025-11-29 10:30 AM"
  },
  {
    id: 2,
    customerName: "Amina Diallo",
    phone: "+221771234567",
    message: "Amina, you're our VIP! ⭐ Special offer: Buy 2 shawarmas, get 1 free. Valid until midnight!",
    status: "Delivered",
    timestamp: "2025-11-29 09:15 AM"
  },
  {
    id: 3,
    customerName: "Fatima Hassan",
    phone: "+254712345678",
    message: "Hey Fatima! 🌟 We miss you! Come back today and get a free drink with any order.",
    status: "Delivered",
    timestamp: "2025-11-28 04:20 PM"
  },
  {
    id: 4,
    customerName: "Kwame Mensah",
    phone: "+233244123456",
    message: "Kwame! 🔥 Flash Sale: All shawarmas 15% off for the next 2 hours. Hurry!",
    status: "Delivered",
    timestamp: "2025-11-28 02:10 PM"
  },
  {
    id: 5,
    customerName: "Aisha Mohammed",
    phone: "+2347012345678",
    message: "Hi Aisha! Your loyalty points: 510. Redeem 500 points for a FREE meal today! 🎁",
    status: "Delivered",
    timestamp: "2025-11-27 11:45 AM"
  }
];

// Analytics Data
export const analyticsData = {
  totalCustomers: customers.length,
  totalRevenue: customers.reduce((sum, c) => sum + c.totalSpent, 0),
  averageLoyaltyPoints: Math.round(
    customers.reduce((sum, c) => sum + c.loyaltyPoints, 0) / customers.length
  ),
  messagesSent: smsLogs.length,
  salesData: [
    { month: "Jun", revenue: 45000 },
    { month: "Jul", revenue: 52000 },
    { month: "Aug", revenue: 48000 },
    { month: "Sep", revenue: 61000 },
    { month: "Oct", revenue: 58000 },
    { month: "Nov", revenue: 73000 }
  ]
};

// AI Message Templates
export const messageTemplates = [
  "🎉 Hi {name}! You've earned {points} bonus points! Get 20% off your next order today!",
  "⭐ {name}, you're our VIP! Special offer: Buy 2, get 1 free. Valid until midnight!",
  "🌟 Hey {name}! We miss you! Come back today and get a free drink with any order.",
  "🔥 {name}! Flash Sale: All items 15% off for the next 2 hours. Hurry!",
  "🎁 Hi {name}! Your loyalty points: {points}. Redeem now for amazing rewards!",
  "💝 {name}, thank you for being awesome! Enjoy a special 25% discount this weekend!",
  "🎊 Great news {name}! You're just {points} points away from a FREE meal!",
  "✨ {name}, exclusive for you: Try our new menu item with 30% off today only!"
];
