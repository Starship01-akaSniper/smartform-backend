# SmartForm AI - Backend API

RESTful API for SmartForm AI browser extension providing advanced form analysis and data mapping.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/smartform-backend.git
cd smartform-backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start the server
npm start
```

The API will be running at `http://localhost:3000`

## 📁 Project Structure

```
backend-api/
├── server.js           # Express server
├── routes/
│   └── formApi.js     # API routes
├── services/
│   ├── formAnalyzer.js    # Form analysis logic
│   └── fieldMapper.js     # Data mapping service
├── package.json
├── .env
└── README.md
```

## 🔌 API Endpoints

### Health Check
```
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "service": "SmartForm AI API",
  "version": "1.0.0"
}
```

### Analyze Form
```
POST /api/analyze-form
```

**Request Body:**
```json
{
  "formData": {
    "formId": "registration-form",
    "fields": [
      {
        "id": "email",
        "name": "email",
        "type": "email",
        "label": "Email Address",
        "required": true
      }
    ]
  }
}
```

**Response:**
```json
{
  "success": true,
  "simplified": {
    "categories": {...},
    "fieldMapping": {...},
    "complexity": {...}
  }
}
```

### Map Data
```
POST /api/map-data
```

**Request Body:**
```json
{
  "userData": {
    "email": "user@example.com",
    "phone": "555-1234"
  },
  "fieldMapping": {...}
}
```

## ⚙️ Configuration

Create a `.env` file:

```env
PORT=3000
NODE_ENV=production
```

## 🛠️ Development

```bash
# Run in development mode with auto-reload
npm run dev

# Run tests (if available)
npm test
```

## 🚢 Deployment

### Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Heroku
```bash
# Login to Heroku
heroku login

# Create app
heroku create smartform-backend

# Deploy
git push heroku main
```

### DigitalOcean App Platform
1. Connect your GitHub repository
2. Configure build settings
3. Deploy automatically on push

## 🔒 Security

- CORS enabled for browser extensions
- Input validation on all endpoints
- No sensitive data stored
- Rate limiting recommended for production

## 📊 Performance

- Response time: < 100ms average
- Supports concurrent requests
- Stateless design for easy scaling

## 🐛 Error Handling

All endpoints return consistent error responses:

```json
{
  "error": "Error type",
  "message": "Detailed error message"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License

## 📧 Support

- Issues: [GitHub Issues](https://github.com/YOUR_USERNAME/smartform-backend/issues)
- Email: support@smartformai.com

---

**Built with Node.js & Express**
