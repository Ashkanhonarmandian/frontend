# Frontend Fitness App - Strapi Backend Integration

This frontend application is now connected to your Strapi backend running on `http://localhost:1337`.

## Setup Instructions

### 1. Start Your Strapi Backend
Make sure your Strapi backend is running on `http://localhost:1337`:
```bash
cd your-strapi-project
npm run develop
```

### 2. Configure Authentication (Optional)
If your Strapi backend requires authentication, you need to set the authentication token in `config.js`:

1. **Get Authentication Token:**
   - Login to your Strapi admin panel at `http://localhost:1337/admin`
   - Go to Settings → API Tokens
   - Create a new token or copy an existing one

2. **Update config.js:**
   ```javascript
   // In config.js, update this line:
   AUTH_TOKEN: 'your-actual-token-here', // Replace with your token
   ```

### 3. Strapi Content Types Required

Make sure your Strapi backend has these content types:

#### Trainers Content Type
- `name` (Text)
- `bio` (Text)
- `profile` (Media - Single)

#### Bookings Content Type
- `clientname` (Text)
- `email` (Email)
- `date` (Date)
- `time` (Time)
- `trainer` (Relation to Trainers)

### 4. CORS Configuration
Ensure your Strapi backend allows requests from your frontend:

1. In your Strapi project, go to `config/middlewares.js`
2. Add your frontend URL to the CORS configuration:
   ```javascript
   module.exports = [
     'strapi::errors',
     {
       name: 'strapi::security',
       config: {
         contentSecurityPolicy: {
           useDefaults: true,
           directives: {
             'connect-src': ["'self'", 'http:', 'https:'],
             'img-src': ["'self'", 'data:', 'blob:', 'http:', 'https:'],
           },
         },
       },
     },
     {
       name: 'strapi::cors',
       config: {
         enabled: true,
         headers: '*',
         origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:8080', 'http://127.0.0.1:8080']
       },
     },
     'strapi::poweredBy',
     'strapi::logger',
     'strapi::query',
     'strapi::body',
     'strapi::session',
     'strapi::favicon',
     'strapi::public',
   ];
   ```

### 5. Permissions
In your Strapi admin panel, make sure to set the correct permissions:

1. Go to Settings → Users & Permissions Plugin → Roles
2. For Public role, enable:
   - `trainers` - find
   - `bookings` - create

## API Endpoints Used

The frontend makes requests to these Strapi API endpoints:

- `GET /api/trainers` - Fetch all trainers with profile images
- `POST /api/bookings` - Create new booking requests

## File Structure

- `config.js` - Configuration file with API endpoints and authentication
- `script.js` - Main JavaScript file with API calls
- `index.html` - HTML structure
- `style.css` - Styling

## Testing the Connection

1. Open your frontend in a browser
2. Check the browser console for any errors
3. The trainers should load from your Strapi backend
4. Try submitting a booking form to test the POST request

## Troubleshooting

- **CORS errors**: Check your Strapi CORS configuration
- **404 errors**: Make sure your content types exist in Strapi
- **Authentication errors**: Check if your token is correct and permissions are set
- **Network errors**: Ensure Strapi is running on `http://localhost:1337`
