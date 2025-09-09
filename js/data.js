// Data module for RTRWH Assessment Application

// Roof type coefficients for runoff calculation
const ROOF_COEFFICIENTS = {
    concrete: 0.9,
    tile: 0.85,
    metal: 0.95,
    asbestos: 0.8
};

// Soil infiltration rates (mm/hr)
const SOIL_INFILTRATION = {
    clay: 2,
    loam: 10,
    sand: 25,
    rock: 1,
    mixed: 8
};

// Water consumption per person per day (liters)
const WATER_CONSUMPTION = {
    rural: 40,
    urban: 135,
    metro: 150
};

// Regional rainfall data (mm/year) - sample data
const REGIONAL_RAINFALL = {
    'mumbai': 2200,
    'delhi': 790,
    'chennai': 1200,
    'kolkata': 1650,
    'bangalore': 970,
    'hyderabad': 790,
    'pune': 650,
    'ahmedabad': 800,
    'jaipur': 650,
    'lucknow': 1010,
    'kanpur': 800,
    'nagpur': 1200,
    'indore': 950,
    'thane': 2200,
    'bhopal': 1150,
    'visakhapatnam': 1100,
    'pimpri-chinchwad': 650,
    'patna': 1200,
    'vadodara': 900,
    'ghaziabad': 790
};

// Aquifer information by region
const AQUIFER_INFO = {
    'north_india': {
        type: 'Alluvial Aquifers',
        depth: '10-50m',
        yield: 'High',
        quality: 'Good to Moderate',
        description: 'Extensive alluvial deposits with high yield potential. Suitable for artificial recharge.'
    },
    'south_india': {
        type: 'Hard Rock Aquifers',
        depth: '15-100m',
        yield: 'Low to Moderate',
        quality: 'Good',
        description: 'Weathered and fractured crystalline rocks. Recharge through fractures and joints.'
    },
    'west_india': {
        type: 'Basaltic Aquifers',
        depth: '20-150m',
        yield: 'Moderate',
        quality: 'Good to Poor',
        description: 'Vesicular basalt with good storage. Variable water quality.'
    },
    'east_india': {
        type: 'Alluvial-Deltaic Aquifers',
        depth: '5-30m',
        quality: 'Poor to Moderate',
        yield: 'High',
        description: 'High yield but quality issues due to arsenic and fluoride contamination.'
    },
    'coastal': {
        type: 'Coastal Aquifers',
        depth: '5-25m',
        yield: 'Moderate',
        quality: 'Poor',
        description: 'Prone to saltwater intrusion. Requires careful management.'
    }
};

// RTRWH structure recommendations based on conditions
const STRUCTURE_RECOMMENDATIONS = {
    high_rainfall: {
        structures: [
            'First Flush Diverter',
            'Storage Tank (Ferrocement/RCC)',
            'Recharge Pit',
            'Recharge Well'
        ],
        priority: 'storage'
    },
    medium_rainfall: {
        structures: [
            'First Flush Diverter',
            'Recharge Pit',
            'Percolation Tank',
            'Small Storage Tank'
        ],
        priority: 'recharge'
    },
    low_rainfall: {
        structures: [
            'Recharge Pit',
            'Injection Well',
            'Percolation Tank'
        ],
        priority: 'recharge'
    }
};

// Cost data (INR)
const COST_DATA = {
    structures: {
        'first_flush_diverter': 3000,
        'storage_tank_1000L': 15000,
        'storage_tank_5000L': 45000,
        'storage_tank_10000L': 85000,
        'recharge_pit_small': 8000,
        'recharge_pit_medium': 15000,
        'recharge_pit_large': 25000,
        'recharge_well': 35000,
        'percolation_tank': 20000,
        'injection_well': 45000,
        'filtration_unit': 12000,
        'pump_system': 8000
    },
    maintenance: {
        annual_percentage: 0.05,
        cleaning_cost: 2000,
        repair_cost: 1500
    },
    water_costs: {
        municipal_per_1000L: 15,
        tanker_per_1000L: 50,
        borewell_electricity_per_1000L: 8
    }
};

// City to region mapping
const CITY_REGION_MAPPING = {
    'mumbai': 'west_india',
    'pune': 'west_india',
    'ahmedabad': 'west_india',
    'surat': 'west_india',
    'nashik': 'west_india',
    'delhi': 'north_india',
    'gurgaon': 'north_india',
    'noida': 'north_india',
    'chandigarh': 'north_india',
    'jaipur': 'north_india',
    'lucknow': 'north_india',
    'kanpur': 'north_india',
    'agra': 'north_india',
    'bangalore': 'south_india',
    'chennai': 'south_india',
    'hyderabad': 'south_india',
    'coimbatore': 'south_india',
    'kochi': 'south_india',
    'trivandrum': 'south_india',
    'mysore': 'south_india',
    'kolkata': 'east_india',
    'bhubaneswar': 'east_india',
    'guwahati': 'east_india',
    'patna': 'east_india',
    'ranchi': 'east_india',
    'goa': 'coastal',
    'visakhapatnam': 'coastal',
    'mangalore': 'coastal',
    'kozhikode': 'coastal'
};

// Structure dimension calculators
const DIMENSION_FORMULAS = {
    recharge_pit: {
        // Volume = (Roof area * Annual rainfall * runoff coefficient) / (365 * infiltration rate)
        calculate: function(roofArea, rainfall, runoffCoeff, infiltrationRate) {
            const dailyRecharge = (roofArea * rainfall * runoffCoeff) / 365;
            const volume = dailyRecharge / infiltrationRate; // cubic meters
            const depth = Math.min(Math.max(volume / 4, 1.5), 3.0); // 1.5m to 3.0m depth
            const area = volume / depth;
            const diameter = Math.sqrt(area * 4 / Math.PI);
            
            return {
                depth: Math.round(depth * 10) / 10,
                diameter: Math.round(diameter * 10) / 10,
                volume: Math.round(volume * 10) / 10
            };
        }
    },
    storage_tank: {
        calculate: function(householdSize, dailyConsumption, storageDays = 7) {
            const volume = householdSize * dailyConsumption * storageDays / 1000; // cubic meters
            const diameter = Math.pow((volume * 4) / (Math.PI * 1.5), 1/3); // assuming height = 1.5 * diameter
            const height = 1.5 * diameter;
            
            return {
                volume: Math.round(volume * 100) / 100,
                diameter: Math.round(diameter * 100) / 100,
                height: Math.round(height * 100) / 100
            };
        }
    },
    recharge_trench: {
        calculate: function(roofArea, rainfall, runoffCoeff) {
            const annualRunoff = roofArea * rainfall * runoffCoeff / 1000; // cubic meters
            const length = Math.min(roofArea / 10, 50); // max 50m length
            const width = 0.5; // standard 0.5m width
            const depth = Math.min(Math.max(annualRunoff / (length * width * 100), 1.0), 2.0);
            
            return {
                length: Math.round(length),
                width: width,
                depth: Math.round(depth * 10) / 10
            };
        }
    }
};

// Feasibility scoring criteria
const FEASIBILITY_CRITERIA = {
    roof_area: {
        excellent: 200,  // > 200 sq m
        good: 100,       // 100-200 sq m
        fair: 50,        // 50-100 sq m
        poor: 0          // < 50 sq m
    },
    rainfall: {
        excellent: 1200, // > 1200 mm/year
        good: 800,       // 800-1200 mm/year
        fair: 500,       // 500-800 mm/year
        poor: 0          // < 500 mm/year
    },
    water_table: {
        excellent: 5,    // > 5m depth
        good: 3,         // 3-5m depth
        fair: 1,         // 1-3m depth
        poor: 0          // < 1m depth
    }
};

// Export functions for use in other modules
function getRoofCoefficient(roofType) {
    return ROOF_COEFFICIENTS[roofType] || 0.8;
}

function getInfiltrationRate(soilType) {
    return SOIL_INFILTRATION[soilType] || 8;
}

function getRegionalRainfall(location) {
    const city = location.toLowerCase();
    return REGIONAL_RAINFALL[city] || 800; // default fallback
}

function getAquiferInfo(location) {
    const city = location.toLowerCase();
    const region = CITY_REGION_MAPPING[city] || 'north_india';
    return AQUIFER_INFO[region];
}

function getStructureRecommendations(rainfall) {
    if (rainfall > 1200) return STRUCTURE_RECOMMENDATIONS.high_rainfall;
    if (rainfall > 600) return STRUCTURE_RECOMMENDATIONS.medium_rainfall;
    return STRUCTURE_RECOMMENDATIONS.low_rainfall;
}

// Monthly rainfall distribution (example for India)
const MONTHLY_RAINFALL_PATTERN = {
    jan: 0.02, feb: 0.02, mar: 0.05, apr: 0.08,
    may: 0.12, jun: 0.20, jul: 0.25, aug: 0.20,
    sep: 0.15, oct: 0.08, nov: 0.02, dec: 0.01
};

function getMonthlyRainfall(annualRainfall) {
    const monthly = {};
    Object.keys(MONTHLY_RAINFALL_PATTERN).forEach(month => {
        monthly[month] = Math.round(annualRainfall * MONTHLY_RAINFALL_PATTERN[month]);
    });
    return monthly;
}
