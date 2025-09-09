// Calculations module for RTRWH Assessment Application

class RTRWHCalculator {
    constructor() {
        this.results = {};
    }

    // Main assessment function
    assessRTRWH(formData) {
        const data = this.parseFormData(formData);
        
        this.results = {
            feasibility: this.assessFeasibility(data),
            structures: this.recommendStructures(data),
            aquifer: this.getAquiferData(data),
            runoff: this.calculateRunoff(data),
            dimensions: this.calculateDimensions(data),
            cost: this.estimateCosts(data)
        };

        return this.results;
    }

    // Parse form data
    parseFormData(formData) {
        const location = formData.get('location');
        const roofArea = parseFloat(formData.get('roofArea'));
        const roofType = formData.get('roofType');
        const soilType = formData.get('soilType');
        const waterTable = parseFloat(formData.get('waterTable')) || 10;
        const householdSize = parseInt(formData.get('householdSize'));
        const currentWaterSource = formData.get('currentWaterSource');
        
        // Get rainfall data
        let annualRainfall = parseFloat(formData.get('annualRainfall'));
        if (!annualRainfall) {
            annualRainfall = getRegionalRainfall(location);
        }

        return {
            location,
            roofArea,
            roofType,
            soilType,
            waterTable,
            annualRainfall,
            householdSize,
            currentWaterSource
        };
    }

    // Assess feasibility
    assessFeasibility(data) {
        let score = 0;
        let maxScore = 100;
        const factors = [];

        // Roof area assessment (30% weight)
        let roofScore = 0;
        if (data.roofArea >= FEASIBILITY_CRITERIA.roof_area.excellent) {
            roofScore = 30;
            factors.push({factor: 'Roof Area', status: 'Excellent', score: 30});
        } else if (data.roofArea >= FEASIBILITY_CRITERIA.roof_area.good) {
            roofScore = 25;
            factors.push({factor: 'Roof Area', status: 'Good', score: 25});
        } else if (data.roofArea >= FEASIBILITY_CRITERIA.roof_area.fair) {
            roofScore = 15;
            factors.push({factor: 'Roof Area', status: 'Fair', score: 15});
        } else {
            roofScore = 5;
            factors.push({factor: 'Roof Area', status: 'Poor', score: 5});
        }
        score += roofScore;

        // Rainfall assessment (40% weight)
        let rainfallScore = 0;
        if (data.annualRainfall >= FEASIBILITY_CRITERIA.rainfall.excellent) {
            rainfallScore = 40;
            factors.push({factor: 'Annual Rainfall', status: 'Excellent', score: 40});
        } else if (data.annualRainfall >= FEASIBILITY_CRITERIA.rainfall.good) {
            rainfallScore = 30;
            factors.push({factor: 'Annual Rainfall', status: 'Good', score: 30});
        } else if (data.annualRainfall >= FEASIBILITY_CRITERIA.rainfall.fair) {
            rainfallScore = 20;
            factors.push({factor: 'Annual Rainfall', status: 'Fair', score: 20});
        } else {
            rainfallScore = 10;
            factors.push({factor: 'Annual Rainfall', status: 'Poor', score: 10});
        }
        score += rainfallScore;

        // Water table assessment (20% weight)
        let waterTableScore = 0;
        if (data.waterTable >= FEASIBILITY_CRITERIA.water_table.excellent) {
            waterTableScore = 20;
            factors.push({factor: 'Water Table Depth', status: 'Excellent', score: 20});
        } else if (data.waterTable >= FEASIBILITY_CRITERIA.water_table.good) {
            waterTableScore = 15;
            factors.push({factor: 'Water Table Depth', status: 'Good', score: 15});
        } else if (data.waterTable >= FEASIBILITY_CRITERIA.water_table.fair) {
            waterTableScore = 10;
            factors.push({factor: 'Water Table Depth', status: 'Fair', score: 10});
        } else {
            waterTableScore = 5;
            factors.push({factor: 'Water Table Depth', status: 'Poor', score: 5});
        }
        score += waterTableScore;

        // Soil type bonus (10% weight)
        const infiltrationRate = getInfiltrationRate(data.soilType);
        let soilScore = 0;
        if (infiltrationRate > 15) {
            soilScore = 10;
            factors.push({factor: 'Soil Permeability', status: 'Excellent', score: 10});
        } else if (infiltrationRate > 8) {
            soilScore = 7;
            factors.push({factor: 'Soil Permeability', status: 'Good', score: 7});
        } else if (infiltrationRate > 3) {
            soilScore = 5;
            factors.push({factor: 'Soil Permeability', status: 'Fair', score: 5});
        } else {
            soilScore = 2;
            factors.push({factor: 'Soil Permeability', status: 'Poor', score: 2});
        }
        score += soilScore;

        let feasibilityLevel = '';
        let recommendation = '';
        
        if (score >= 80) {
            feasibilityLevel = 'Highly Feasible';
            recommendation = 'Excellent conditions for RTRWH implementation. Consider both storage and recharge systems.';
        } else if (score >= 60) {
            feasibilityLevel = 'Feasible';
            recommendation = 'Good conditions for RTRWH. Focus on the most suitable structure type.';
        } else if (score >= 40) {
            feasibilityLevel = 'Moderately Feasible';
            recommendation = 'RTRWH is possible with careful planning and appropriate structure selection.';
        } else {
            feasibilityLevel = 'Limited Feasibility';
            recommendation = 'Consider alternative water conservation methods or improving site conditions.';
        }

        return {
            score: Math.round(score),
            level: feasibilityLevel,
            recommendation,
            factors
        };
    }

    // Calculate runoff potential
    calculateRunoff(data) {
        const runoffCoeff = getRoofCoefficient(data.roofType);
        const annualRunoff = data.roofArea * data.annualRainfall * runoffCoeff / 1000; // cubic meters
        const monthlyRunoff = data.roofArea * data.annualRainfall * runoffCoeff / 12000; // monthly average
        const dailyConsumption = data.householdSize * 135; // liters per day (urban average)
        const monthlyConsumption = dailyConsumption * 30 / 1000; // cubic meters
        
        const harvestableDays = (annualRunoff * 1000) / dailyConsumption;
        const surplusDeficit = annualRunoff - (monthlyConsumption * 12);

        return {
            annualRunoff: Math.round(annualRunoff * 100) / 100,
            monthlyAverage: Math.round(monthlyRunoff * 100) / 100,
            runoffCoefficient: runoffCoeff,
            harvestableDays: Math.round(harvestableDays),
            surplusDeficit: Math.round(surplusDeficit * 100) / 100,
            monthlyConsumption: Math.round(monthlyConsumption * 100) / 100,
            selfSufficiencyRatio: Math.round((annualRunoff / (monthlyConsumption * 12)) * 100)
        };
    }

    // Recommend structures
    recommendStructures(data) {
        const recommendations = getStructureRecommendations(data.annualRainfall);
        const infiltrationRate = getInfiltrationRate(data.soilType);
        
        let primaryStructures = [...recommendations.structures];
        let additionalRecommendations = [];

        // Customize based on soil type
        if (infiltrationRate < 3) {
            additionalRecommendations.push('Consider lined recharge structures due to low soil permeability');
            additionalRecommendations.push('Storage tanks recommended over direct recharge');
        } else if (infiltrationRate > 20) {
            additionalRecommendations.push('Excellent soil conditions for direct recharge');
            additionalRecommendations.push('Consider multiple recharge points');
        }

        // Customize based on water table
        if (data.waterTable < 3) {
            additionalRecommendations.push('Shallow water table - use injection wells carefully');
        } else if (data.waterTable > 20) {
            additionalRecommendations.push('Deep water table - recharge wells recommended');
        }

        // Customize based on roof area
        if (data.roofArea > 300) {
            additionalRecommendations.push('Large roof area - consider multiple collection points');
        }

        return {
            primaryStructures,
            priority: recommendations.priority,
            additionalRecommendations,
            suitabilityScore: this.calculateStructureSuitability(data)
        };
    }

    // Calculate structure suitability
    calculateStructureSuitability(data) {
        const scores = {};
        
        // Storage tank suitability
        scores.storageTank = 50 + 
            (data.annualRainfall > 800 ? 20 : 0) +
            (data.roofArea > 100 ? 15 : 0) +
            (data.currentWaterSource === 'tanker' ? 15 : 0);

        // Recharge pit suitability
        const infiltrationRate = getInfiltrationRate(data.soilType);
        scores.rechargePit = 30 + 
            (infiltrationRate > 10 ? 25 : infiltrationRate > 5 ? 15 : 5) +
            (data.waterTable > 5 ? 20 : data.waterTable > 2 ? 10 : 0) +
            (data.roofArea > 150 ? 15 : 10);

        // Recharge well suitability
        scores.rechargeWell = 40 + 
            (data.waterTable > 10 ? 25 : data.waterTable > 5 ? 15 : 5) +
            (data.annualRainfall > 600 ? 20 : 10) +
            (infiltrationRate > 5 ? 15 : 5);

        return scores;
    }

    // Get aquifer information
    getAquiferData(data) {
        const aquiferInfo = getAquiferInfo(data.location);
        
        return {
            ...aquiferInfo,
            estimatedDepth: data.waterTable || 'Not specified',
            rechargeRecommendation: this.getRechargeRecommendation(aquiferInfo, data)
        };
    }

    // Get recharge recommendation based on aquifer type
    getRechargeRecommendation(aquiferInfo, data) {
        switch(aquiferInfo.type) {
            case 'Alluvial Aquifers':
                return 'Excellent for artificial recharge. Use recharge pits and percolation tanks.';
            case 'Hard Rock Aquifers':
                return 'Focus on fracture zone recharge. Recharge wells and shafts recommended.';
            case 'Basaltic Aquifers':
                return 'Good for recharge through vesicular zones. Multiple recharge points advisable.';
            case 'Coastal Aquifers':
                return 'Careful recharge needed to prevent saltwater intrusion. Monitor water quality.';
            default:
                return 'Standard recharge structures suitable. Monitor groundwater levels.';
        }
    }

    // Calculate structure dimensions
    calculateDimensions(data) {
        const runoffCoeff = getRoofCoefficient(data.roofType);
        const infiltrationRate = getInfiltrationRate(data.soilType);
        
        const dimensions = {};

        // Recharge pit dimensions
        dimensions.rechargePit = DIMENSION_FORMULAS.recharge_pit.calculate(
            data.roofArea, data.annualRainfall, runoffCoeff, infiltrationRate
        );

        // Storage tank dimensions
        dimensions.storageTank = DIMENSION_FORMULAS.storage_tank.calculate(
            data.householdSize, 135 // urban consumption
        );

        // Recharge trench dimensions
        dimensions.rechargeTrench = DIMENSION_FORMULAS.recharge_trench.calculate(
            data.roofArea, data.annualRainfall, runoffCoeff
        );

        // First flush diverter sizing
        dimensions.firstFlushDiverter = {
            capacity: Math.max(data.roofArea * 0.5, 200), // 0.5L per sq m, minimum 200L
            pipeDiameter: data.roofArea > 200 ? 150 : 100 // mm
        };

        return dimensions;
    }

    // Estimate costs
    estimateCosts(data) {
        const structures = this.recommendStructures(data);
        const dimensions = this.calculateDimensions(data);
        
        let totalCost = 0;
        const breakdown = [];

        // Basic structures cost
        breakdown.push({
            item: 'First Flush Diverter',
            cost: COST_DATA.structures.first_flush_diverter,
            essential: true
        });
        totalCost += COST_DATA.structures.first_flush_diverter;

        // Storage tank cost (if recommended)
        if (structures.priority === 'storage' || data.annualRainfall > 1000) {
            const tankVolume = dimensions.storageTank.volume * 1000; // convert to liters
            let tankCost = 0;
            if (tankVolume <= 1000) {
                tankCost = COST_DATA.structures.storage_tank_1000L;
            } else if (tankVolume <= 5000) {
                tankCost = COST_DATA.structures.storage_tank_5000L;
            } else {
                tankCost = COST_DATA.structures.storage_tank_10000L;
            }
            
            breakdown.push({
                item: `Storage Tank (${Math.round(tankVolume)}L)`,
                cost: tankCost,
                essential: true
            });
            totalCost += tankCost;
        }

        // Recharge pit cost
        const pitVolume = dimensions.rechargePit.volume;
        let pitCost = 0;
        if (pitVolume <= 5) {
            pitCost = COST_DATA.structures.recharge_pit_small;
        } else if (pitVolume <= 15) {
            pitCost = COST_DATA.structures.recharge_pit_medium;
        } else {
            pitCost = COST_DATA.structures.recharge_pit_large;
        }
        
        breakdown.push({
            item: `Recharge Pit (${pitVolume} cu.m)`,
            cost: pitCost,
            essential: true
        });
        totalCost += pitCost;

        // Additional components
        breakdown.push({
            item: 'Filtration Unit',
            cost: COST_DATA.structures.filtration_unit,
            essential: false
        });

        breakdown.push({
            item: 'Pump System (if needed)',
            cost: COST_DATA.structures.pump_system,
            essential: false
        });

        // Annual maintenance cost
        const annualMaintenance = totalCost * COST_DATA.maintenance.annual_percentage;

        // Cost-benefit analysis
        const annualRunoff = this.calculateRunoff(data).annualRunoff * 1000; // liters
        const waterCostSaving = this.calculateWaterCostSaving(data, annualRunoff);
        const paybackPeriod = totalCost / waterCostSaving;

        return {
            totalCost: Math.round(totalCost),
            breakdown,
            annualMaintenance: Math.round(annualMaintenance),
            annualSaving: Math.round(waterCostSaving),
            paybackPeriod: Math.round(paybackPeriod * 10) / 10,
            benefitCostRatio: Math.round((waterCostSaving * 10 / totalCost) * 100) / 100,
            netBenefit10Years: Math.round((waterCostSaving * 10) - totalCost - (annualMaintenance * 10))
        };
    }

    // Calculate water cost saving
    calculateWaterCostSaving(data, harvestedWater) {
        let costPerLiter = 0;
        
        switch(data.currentWaterSource) {
            case 'municipal':
                costPerLiter = COST_DATA.water_costs.municipal_per_1000L / 1000;
                break;
            case 'tanker':
                costPerLiter = COST_DATA.water_costs.tanker_per_1000L / 1000;
                break;
            case 'borewell':
                costPerLiter = COST_DATA.water_costs.borewell_electricity_per_1000L / 1000;
                break;
            default:
                costPerLiter = COST_DATA.water_costs.municipal_per_1000L / 1000;
        }

        return harvestedWater * costPerLiter;
    }
}

// Global calculator instance
const calculator = new RTRWHCalculator();
