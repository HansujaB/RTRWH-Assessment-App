# RTRWH & Artificial Recharge Assessment Tool

A comprehensive web-based application for assessing Rooftop Rainwater Harvesting (RTRWH) and Artificial Recharge potential with on-spot calculations and recommendations.

## 🌟 Features

### ✅ Complete Assessment Capabilities
- **Feasibility Analysis**: Comprehensive scoring based on roof area, rainfall, water table depth, and soil conditions
- **Structure Recommendations**: Intelligent suggestions for RTRWH and artificial recharge structures
- **Aquifer Information**: Regional aquifer characteristics and recharge recommendations
- **Runoff Calculations**: Detailed water harvesting potential calculations
- **Structure Dimensioning**: Precise dimensions for pits, trenches, tanks, and other structures
- **Cost-Benefit Analysis**: Complete financial assessment with payback period calculations

### 📊 Visual Analytics
- Monthly rainfall and harvesting potential charts
- 10-year cost-benefit analysis visualization
- Interactive assessment results display
- Color-coded feasibility indicators

### 🎯 Smart Features
- Auto-population of regional rainfall data
- Location-based aquifer information
- Soil-specific infiltration calculations
- Multiple structure suitability scoring
- Real-time form validation

## 🏗️ Technical Architecture

### Frontend
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern responsive design with animations
- **JavaScript**: Vanilla JS with modular architecture
- **Chart.js**: Interactive data visualization

### Data Management
- Regional rainfall database for Indian cities
- Comprehensive aquifer information system
- Soil infiltration rates database
- Cost estimation matrices
- Structure dimension calculation formulas

## 📁 Project Structure

```
RTRWH-Assessment-App/
├── index.html              # Main application page
├── css/
│   └── style.css          # Application styles
├── js/
│   ├── app.js             # Main application logic
│   ├── calculations.js    # Assessment calculations
│   └── data.js            # Data constants and utilities
├── assets/                # Static assets
├── data/                  # Data files
└── README.md              # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software installation required

### Installation
1. Clone or download the repository
2. Extract files to desired directory
3. Open `index.html` in a web browser
4. Start using the assessment tool

### Usage
1. **Input Site Data**: Enter location, roof area, soil type, and other site characteristics
2. **Submit Assessment**: Click the "Assess RTRWH Potential" button
3. **Review Results**: Analyze feasibility, recommendations, and cost estimates
4. **Export/Save**: Use browser's print function or screenshot for record-keeping

## 🔍 Assessment Methodology

### Feasibility Scoring (100 points)
- **Roof Area (30%)**: Based on catchment area available
- **Annual Rainfall (40%)**: Regional precipitation patterns
- **Water Table Depth (20%)**: Groundwater level considerations
- **Soil Permeability (10%)**: Infiltration characteristics

### Structure Recommendations
- **High Rainfall Areas (>1200mm)**: Storage-focused systems
- **Medium Rainfall Areas (600-1200mm)**: Balanced approach
- **Low Rainfall Areas (<600mm)**: Recharge-focused systems

### Cost Calculations
- Material and construction costs (2024 Indian market rates)
- Annual maintenance (5% of capital cost)
- Water cost savings based on current source
- 10-year net present value analysis

## 💧 Supported Structures

### Storage Systems
- Ferrocement tanks (1000L - 10000L)
- RCC storage tanks
- First flush diverters
- Filtration units

### Recharge Systems
- Recharge pits (small/medium/large)
- Recharge wells
- Percolation tanks
- Injection wells
- Recharge trenches

### Accessories
- Pump systems
- Distribution networks
- Water quality monitoring

## 🌍 Regional Coverage

### Supported Regions
- **North India**: Alluvial aquifers (Delhi, Lucknow, Jaipur, etc.)
- **South India**: Hard rock aquifers (Bangalore, Chennai, Hyderabad, etc.)
- **West India**: Basaltic aquifers (Mumbai, Pune, Ahmedabad, etc.)
- **East India**: Deltaic aquifers (Kolkata, Patna, Bhubaneswar, etc.)
- **Coastal Areas**: Coastal aquifers with salinity considerations

### Data Sources
- Central Ground Water Board (CGWB)
- India Meteorological Department (IMD)
- Bureau of Indian Standards (BIS)
- Regional water authorities

## 📈 Calculation Formulas

### Runoff Calculation
```
Annual Runoff (m³) = Roof Area (m²) × Annual Rainfall (mm) × Runoff Coefficient / 1000
```

### Recharge Pit Dimensions
```
Volume = (Roof Area × Rainfall × Runoff Coeff) / (365 × Infiltration Rate)
Depth = 1.5m to 3.0m (optimized)
Diameter = √(Volume × 4 / (π × Depth))
```

### Storage Tank Sizing
```
Volume = Household Size × Daily Consumption × Storage Days / 1000
```

## 🔧 Customization

### Adding New Locations
Update the `REGIONAL_RAINFALL` object in `js/data.js`:
```javascript
'new_city': rainfall_value_mm,
```

### Modifying Cost Data
Edit the `COST_DATA` object in `js/data.js` to reflect local market rates:
```javascript
structures: {
    'structure_name': cost_in_inr,
    // ... other structures
}
```

### Extending Aquifer Information
Add new regions to `AQUIFER_INFO` in `js/data.js`:
```javascript
'region_name': {
    type: 'Aquifer Type',
    depth: 'Depth Range',
    yield: 'Yield Category',
    quality: 'Water Quality',
    description: 'Detailed description'
}
```

## 🎨 UI Features

### Responsive Design
- Mobile-friendly interface
- Tablet and desktop optimized
- Touch-friendly controls
- Accessible color scheme

### User Experience
- Progressive disclosure of information
- Loading animations
- Error handling and validation
- Smooth scrolling and transitions

## 📊 Output Features

### Assessment Report Includes
- Executive summary with feasibility score
- Detailed structure recommendations
- Precise dimension calculations
- Comprehensive cost breakdown
- Visual charts and graphs
- Implementation timeline suggestions

### Export Options
- Print-friendly layout
- Screenshot capability
- Data export potential (future enhancement)

## 🔍 Validation & Testing

### Input Validation
- Required field checking
- Numeric range validation
- Logical consistency checks
- User-friendly error messages

### Calculation Verification
- Cross-checked with manual calculations
- Validated against established formulas
- Tested with various input scenarios

## 🔮 Future Enhancements

### Planned Features
- **GPS Integration**: Automatic location detection
- **Satellite Data**: Real-time rainfall and soil data
- **PDF Reports**: Professional assessment reports
- **Multi-language Support**: Regional language options
- **Mobile App**: Native mobile application
- **Database Integration**: User project management
- **Advanced Analytics**: ML-based recommendations

### Technical Improvements
- **Backend API**: Server-side calculations
- **User Accounts**: Project saving and management
- **Real-time Data**: Live weather and groundwater data
- **3D Visualization**: Interactive structure models

## 📞 Support

### Documentation
- Inline help text and tooltips
- Comprehensive user manual
- Video tutorials (planned)
- FAQ section

### Technical Support
- GitHub Issues for bug reports
- Feature requests welcome
- Community discussions

## 📄 License

This project is open-source and available under the MIT License. See LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please read CONTRIBUTING.md for guidelines on:
- Code standards
- Testing requirements
- Documentation updates
- Feature proposals

## 🙏 Acknowledgments

- Central Ground Water Board (CGWB) for aquifer data
- India Meteorological Department for rainfall data
- Water conservation experts and researchers
- Open-source community for tools and libraries

---

**Version**: 1.0.0  
**Last Updated**: September 2025  
**Maintained by**: RTRWH Assessment Team
