// config.js - Configuration for Strapi Backend Connection
const CONFIG = {
  // Base URL for your Strapi backend
  BASE_URL: 'http://localhost:1337',
  
  // API endpoints
  API: {
    TRAINERS: '/api/trainers',
    BOOKINGS: '/api/bookings',
    UPLOADS: '/uploads'
  },
  
  // Authentication token (set this if you have authentication enabled)
  // You can get this token from Strapi admin panel or by logging in via API
  AUTH_TOKEN: null, // Replace with your actual token if needed
  
  // Request headers
  getHeaders: function() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    // Add authorization header if token is available
    if (this.AUTH_TOKEN) {
      headers['Authorization'] = `Bearer ${this.AUTH_TOKEN}`;
    }
    
    return headers;
  },
  
  // Build full API URL
  getApiUrl: function(endpoint) {
    return `${this.BASE_URL}${endpoint}`;
  },
  
  // Build media URL
  getMediaUrl: function(path) {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `${this.BASE_URL}${path}`;
  }
};

// Make CONFIG available globally
window.CONFIG = CONFIG;
