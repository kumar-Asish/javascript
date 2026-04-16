const basicAuth = require('express-basic-auth');

const adminAuth = basicAuth({
  users: { 
    [process.env.ADMIN_USERNAME || 'admin']: process.env.ADMIN_PASSWORD || 'admin123' 
  },
  challenge: true,
  realm: 'Admin Area'
});

module.exports = adminAuth;