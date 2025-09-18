# Ground Water Level Tracker

A comprehensive web application for tracking and predicting groundwater levels using machine learning and data visualization.

## Features

### Core Functionality
- **Location-based Analysis**: Input State, District, and Village for targeted analysis
- **ML-Powered Predictions**: Advanced machine learning models predict average groundwater levels for 2020-2021
- **Historical Data Visualization**: Interactive charts showing groundwater trends over time
- **Real-time Analytics**: Dynamic calculations and trend analysis
- **Data Upload**: Support for Excel/CSV dataset uploads
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Technical Features
- **Frontend**: React with TypeScript, Tailwind CSS, Chart.js
- **Backend**: Node.js with Express API
- **Machine Learning**: Custom ML models for groundwater prediction
- **Data Processing**: Excel/CSV file processing with XLSX
- **Visualization**: Interactive charts with Chart.js and React Chart.js 2

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Start Backend Server** (in a new terminal)
   ```bash
   npm run server
   ```

4. **Access Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## Usage

### Basic Usage
1. Select your State from the dropdown
2. Choose the District within that state
3. Select the specific Village
4. Click "Analyze" to get ML-powered predictions
5. View results including:
   - Average groundwater level for 2020-2021
   - Confidence level of the prediction
   - Trend analysis (increasing/decreasing/stable)
   - Historical data visualization

### Data Management
- Upload your own groundwater datasets (Excel/CSV format)
- Expected columns: State, District, Village, Year, Month, Pre-Monsoon Level, Post-Monsoon Level
- The system will automatically process and integrate new data

### API Endpoints
- `POST /api/predict` - Get groundwater predictions
- `POST /api/upload-data` - Upload new dataset
- `GET /api/health` - Check server status

## Dataset Format

The application expects groundwater data in the following format:

| State | District | Village | Year | Month | Pre-Monsoon Level | Post-Monsoon Level | Season | Latitude | Longitude |
|-------|----------|---------|------|-------|-------------------|--------------------|---------|-----------|-----------| 
| Gujarat | District A | Village 1 | 2020 | 1 | 15.2 | 12.8 | Pre-Monsoon | 23.0225 | 72.5714 |

## Machine Learning Model

The application uses multiple approaches for groundwater level prediction:

1. **Historical Data Analysis**: When sufficient historical data is available
2. **Regional Pattern Models**: Based on state-wise groundwater characteristics
3. **Time Series Analysis**: Trend detection and forecasting
4. **Confidence Scoring**: Reliability assessment of predictions

## Architecture

```
├── src/
│   ├── components/          # React components
│   ├── types/              # TypeScript definitions
│   └── utils/              # Utility functions
├── server/
│   ├── services/           # Backend services
│   ├── utils/              # Server utilities
│   └── uploads/            # File upload storage
└── public/                 # Static assets
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details