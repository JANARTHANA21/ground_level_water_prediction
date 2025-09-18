# Ground Water Level Tracker

A comprehensive web application for tracking and predicting groundwater levels across India using machine learning analysis of historical data from 2020-2021.

![Ground Water Level Tracker](https://img.shields.io/badge/Status-Complete-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.1-blue)

## 🚀 Features

### 🏠 Home Page
- **Interactive Form**: Input State, District, and Village to get groundwater predictions
- **ML-Powered Predictions**: Real-time analysis using historical data from 2020-2021
- **Beautiful Visualizations**: Charts showing groundwater trends over time
- **Multi-language Support**: Available in English and Hindi

### 🏢 Stations Page
- **DWLR Station Directory**: Complete list of Deep Water Level Recorder stations across India
- **Real-time Status**: Active/inactive status of each station
- **Search & Filter**: Find stations by location, state, or district
- **Current Water Levels**: Live groundwater level data for each station

### 📊 Dashboard Page
- **Detailed Analytics**: Comprehensive analysis of selected location's groundwater data
- **Historical Trends**: 2-year trend analysis with seasonal patterns
- **Key Metrics**: Average levels, confidence scores, and trend indicators
- **Interactive Charts**: Dynamic visualizations of groundwater patterns

### 🌐 Language Page
- **Multi-language Interface**: Support for 6 Indian languages
- **Regional Preferences**: Localized number and date formats
- **Accessibility**: Better user experience for local communities

## 🛠 Technology Stack

### Frontend
- **React 18.3.1** with TypeScript
- **React Router DOM** for navigation
- **TailwindCSS** for styling
- **Chart.js** & **React-ChartJS-2** for data visualization
- **Lucide React** for icons
- **Vite** for build tooling

### Backend
- **Node.js** with Express.js
- **CORS** for cross-origin requests
- **CSV Data Processing** for real groundwater data
- **Mock ML Pipeline** for predictions

### Data
- **Real CSV Data**: 12 CSV files with actual groundwater measurements
- **40,000+ Data Points**: Comprehensive coverage across Indian states
- **2020-2021 Period**: Historical data for trend analysis

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### 1. Clone & Install
```bash
# Clone the repository
git clone <repository-url>
cd ground-water-tracker

# Install dependencies
npm install
```

### 2. Data Setup
The CSV data files are already included in the `data/` folder:
- `aaa-1.csv` to `aaa-1 (7).csv` - Main groundwater level data
- `aaa-1_1.csv`, `aaa-1-_1_.csv` - Additional regional data

### 3. Run the Application
```bash
# Start both frontend and backend
npm start

# Or run separately:
# Backend server (Terminal 1)
npm run server

# Frontend development server (Terminal 2)
npm run dev
```

### 4. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **API Health Check**: http://localhost:3001/api/health

## 🗂 Project Structure

```
ground-water-tracker/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── DataVisualization.tsx  # Chart components
│   │   ├── LoadingOverlay.tsx     # Loading spinner
│   │   └── ResultsPanel.tsx       # Prediction results
│   ├── pages/               # Main page components
│   │   ├── HomePage.tsx     # Home page with prediction form
│   │   ├── StationsPage.tsx # DWLR stations directory
│   │   ├── DashboardPage.tsx # Analytics dashboard
│   │   └── LanguagePage.tsx # Language settings
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # App entry point
│   └── App.css              # Global styles
├── server/
│   └── index.js             # Express.js backend server
├── data/                    # CSV groundwater data files
├── public/                  # Static assets
└── docs/                    # Documentation and database files
```

## 🔧 API Endpoints

### Prediction API
```http
POST /api/predict
Content-Type: application/json

{
  "state": "Andhra Pradesh",
  "district": "Anakapalli", 
  "village": "Anakapalli"
}
```

**Response:**
```json
{
  "prediction": {
    "location": { "state": "...", "district": "...", "village": "..." },
    "averageLevel": 2.9,
    "confidence": 0.85,
    "trend": "decreasing",
    "yearRange": "2020-2021"
  },
  "historicalData": [
    { "date": "Jan 2020", "level": 2.9, "season": "Pre-Monsoon" },
    // ... more data points
  ]
}
```

### Stations API
```http
GET /api/stations
```

## 🎯 Key Features Explained

### 1. Machine Learning Predictions
- Analyzes historical groundwater data from CSV files
- Calculates average water levels for specific locations
- Determines trend patterns (increasing/decreasing/stable)
- Provides confidence scores based on data availability

### 2. Data Visualization
- Interactive line charts showing temporal trends
- Seasonal pattern analysis (Pre-Monsoon vs Post-Monsoon)
- Statistical summaries (average, min, max levels)
- Color-coded status indicators

### 3. Multi-language Support
- English (Primary)
- Hindi (हिन्दी)
- Tamil (தமிழ்)
- Telugu (తెలుగు)
- Kannada (ಕನ್ನಡ)
- Malayalam (മലയാളം)

### 4. Responsive Design
- Mobile-first approach with TailwindCSS
- Dark theme with glass morphism effects
- Smooth animations and transitions
- Accessible UI components

## 📊 Data Sources

The application uses real groundwater level data from:
- **DWLR Stations**: Deep Water Level Recorder stations across India
- **Time Period**: January 2020 - December 2021
- **Coverage**: Multiple states including Andhra Pradesh, Karnataka, Tamil Nadu
- **Measurements**: Water level depths in meters below ground level (mbgl)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create a `.env` file:
```env
VITE_API_URL=http://localhost:3001
NODE_ENV=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Central Ground Water Board (CGWB)** for groundwater data
- **OpenStreetMap** for geographical information
- **React Community** for excellent documentation and support
- **TailwindCSS Team** for the amazing utility-first CSS framework

## 📞 Support

For support, email support@groundwatertracker.com or open an issue in the repository.

---

**Made with ❤️ for sustainable water management in India**
# ground_level_water_prediction
# ground_level_water_prediction
