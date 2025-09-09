// Main application JavaScript file

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('assessmentForm');
    const resultsSection = document.getElementById('results');

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading state
        showLoading();
        
        // Get form data
        const formData = new FormData(form);
        
        // Simulate processing delay for better UX
        setTimeout(() => {
            try {
                // Perform assessment
                const results = calculator.assessRTRWH(formData);
                
                // Display results
                displayResults(results);
                
                // Show results section
                resultsSection.style.display = 'block';
                resultsSection.scrollIntoView({ behavior: 'smooth' });
                
            } catch (error) {
                console.error('Assessment error:', error);
                showError('An error occurred during assessment. Please check your inputs and try again.');
            }
        }, 1500);
    });

    // Auto-populate rainfall data when location is entered
    document.getElementById('location').addEventListener('blur', function() {
        const location = this.value.trim();
        const rainfallInput = document.getElementById('annualRainfall');
        
        if (location && !rainfallInput.value) {
            const estimatedRainfall = getRegionalRainfall(location);
            if (estimatedRainfall !== 800) { // Not the default fallback
                rainfallInput.value = estimatedRainfall;
                rainfallInput.style.backgroundColor = '#e6f3ff';
                setTimeout(() => {
                    rainfallInput.style.backgroundColor = '';
                }, 2000);
            }
        }
    });
});

function showLoading() {
    const button = document.querySelector('.assess-btn');
    const originalText = button.innerHTML;
    button.innerHTML = '<div class="loading"></div> Processing Assessment...';
    button.disabled = true;
    
    // Restore button after processing
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

function showError(message) {
    const resultsSection = document.getElementById('results');
    resultsSection.innerHTML = `
        <div class="error-message" style="background: #fed7d7; color: #c53030; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
            <h3>❌ Assessment Error</h3>
            <p>${message}</p>
        </div>
    `;
    resultsSection.style.display = 'block';
}

function displayResults(results) {
    // Display feasibility results
    displayFeasibilityResults(results.feasibility);
    
    // Display structure recommendations
    displayStructureResults(results.structures);
    
    // Display aquifer information
    displayAquiferResults(results.aquifer);
    
    // Display runoff calculations
    displayRunoffResults(results.runoff);
    
    // Display dimensions
    displayDimensionResults(results.dimensions);
    
    // Display cost analysis
    displayCostResults(results.cost);
    
    // Create charts
    createRainfallChart(results);
    createCostBenefitChart(results);
}

function displayFeasibilityResults(feasibility) {
    const container = document.getElementById('feasibilityResult');
    
    let statusClass = 'status-low';
    if (feasibility.score >= 80) statusClass = 'status-high';
    else if (feasibility.score >= 60) statusClass = 'status-medium';
    
    let factorsList = '';
    feasibility.factors.forEach(factor => {
        const factorClass = factor.status === 'Excellent' ? 'status-high' :
                           factor.status === 'Good' ? 'status-medium' : 'status-low';
        factorsList += `
            <div class="metric">
                <span class="metric-label">${factor.factor}:</span>
                <span class="status-indicator ${factorClass}">${factor.status} (${factor.score})</span>
            </div>
        `;
    });
    
    container.innerHTML = `
        <div class="metric">
            <span class="metric-label">Feasibility Score:</span>
            <span class="status-indicator ${statusClass}">${feasibility.score}/100</span>
        </div>
        <div class="metric">
            <span class="metric-label">Assessment:</span>
            <span class="metric-value">${feasibility.level}</span>
        </div>
        <div style="margin: 1rem 0; padding: 1rem; background: #f0f8ff; border-radius: 5px;">
            <strong>Recommendation:</strong><br>
            ${feasibility.recommendation}
        </div>
        <div style="margin-top: 1rem;">
            <h4>Assessment Factors:</h4>
            ${factorsList}
        </div>
    `;
}

function displayStructureResults(structures) {
    const container = document.getElementById('structuresResult');
    
    let structuresList = structures.primaryStructures.map(structure => 
        `<li>${structure}</li>`
    ).join('');
    
    let additionalList = structures.additionalRecommendations.map(rec => 
        `<li>${rec}</li>`
    ).join('');
    
    let suitabilityScores = '';
    Object.keys(structures.suitabilityScore).forEach(structure => {
        const score = structures.suitabilityScore[structure];
        const statusClass = score >= 80 ? 'status-high' : score >= 60 ? 'status-medium' : 'status-low';
        const structureName = structure.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
        
        suitabilityScores += `
            <div class="metric">
                <span class="metric-label">${structureName}:</span>
                <span class="status-indicator ${statusClass}">${score}%</span>
            </div>
        `;
    });
    
    container.innerHTML = `
        <div class="metric">
            <span class="metric-label">Priority:</span>
            <span class="metric-value">${structures.priority === 'storage' ? 'Storage Focus' : 'Recharge Focus'}</span>
        </div>
        
        <div style="margin: 1rem 0;">
            <h4>Recommended Structures:</h4>
            <ul class="recommendation-list">${structuresList}</ul>
        </div>
        
        <div style="margin: 1rem 0;">
            <h4>Structure Suitability Scores:</h4>
            ${suitabilityScores}
        </div>
        
        ${additionalList ? `
            <div style="margin: 1rem 0;">
                <h4>Additional Recommendations:</h4>
                <ul class="recommendation-list">${additionalList}</ul>
            </div>
        ` : ''}
    `;
}

function displayAquiferResults(aquifer) {
    const container = document.getElementById('aquiferResult');
    
    container.innerHTML = `
        <div class="metric">
            <span class="metric-label">Aquifer Type:</span>
            <span class="metric-value">${aquifer.type}</span>
        </div>
        <div class="metric">
            <span class="metric-label">Typical Depth:</span>
            <span class="metric-value">${aquifer.depth}</span>
        </div>
        <div class="metric">
            <span class="metric-label">Water Table Depth:</span>
            <span class="metric-value">${aquifer.estimatedDepth}m</span>
        </div>
        <div class="metric">
            <span class="metric-label">Yield Potential:</span>
            <span class="metric-value">${aquifer.yield}</span>
        </div>
        <div class="metric">
            <span class="metric-label">Water Quality:</span>
            <span class="metric-value">${aquifer.quality}</span>
        </div>
        
        <div style="margin: 1rem 0; padding: 1rem; background: #f0f8ff; border-radius: 5px;">
            <strong>Description:</strong><br>
            ${aquifer.description}
        </div>
        
        <div style="margin: 1rem 0; padding: 1rem; background: #f0fff0; border-radius: 5px;">
            <strong>Recharge Recommendation:</strong><br>
            ${aquifer.rechargeRecommendation}
        </div>
    `;
}

function displayRunoffResults(runoff) {
    const container = document.getElementById('runoffResult');
    
    const sufficiencyClass = runoff.selfSufficiencyRatio >= 80 ? 'status-high' :
                           runoff.selfSufficiencyRatio >= 50 ? 'status-medium' : 'status-low';
    
    container.innerHTML = `
        <div class="metric">
            <span class="metric-label">Annual Runoff:</span>
            <span class="metric-value">${runoff.annualRunoff} m³ (${runoff.annualRunoff * 1000} L)</span>
        </div>
        <div class="metric">
            <span class="metric-label">Monthly Average:</span>
            <span class="metric-value">${runoff.monthlyAverage} m³</span>
        </div>
        <div class="metric">
            <span class="metric-label">Runoff Coefficient:</span>
            <span class="metric-value">${runoff.runoffCoefficient}</span>
        </div>
        <div class="metric">
            <span class="metric-label">Harvestable Days:</span>
            <span class="metric-value">${runoff.harvestableDays} days/year</span>
        </div>
        <div class="metric">
            <span class="metric-label">Monthly Consumption:</span>
            <span class="metric-value">${runoff.monthlyConsumption} m³</span>
        </div>
        <div class="metric">
            <span class="metric-label">Self-sufficiency:</span>
            <span class="status-indicator ${sufficiencyClass}">${runoff.selfSufficiencyRatio}%</span>
        </div>
        <div class="metric">
            <span class="metric-label">Annual Balance:</span>
            <span class="metric-value ${runoff.surplusDeficit > 0 ? 'status-high' : 'status-low'}">
                ${runoff.surplusDeficit > 0 ? '+' : ''}${runoff.surplusDeficit} m³
            </span>
        </div>
    `;
}

function displayDimensionResults(dimensions) {
    const container = document.getElementById('dimensionsResult');
    
    container.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <h4>🕳️ Recharge Pit</h4>
            <div class="metric">
                <span class="metric-label">Depth:</span>
                <span class="metric-value">${dimensions.rechargePit.depth} m</span>
            </div>
            <div class="metric">
                <span class="metric-label">Diameter:</span>
                <span class="metric-value">${dimensions.rechargePit.diameter} m</span>
            </div>
            <div class="metric">
                <span class="metric-label">Volume:</span>
                <span class="metric-value">${dimensions.rechargePit.volume} m³</span>
            </div>
        </div>
        
        <div style="margin-bottom: 1rem;">
            <h4>🛢️ Storage Tank</h4>
            <div class="metric">
                <span class="metric-label">Capacity:</span>
                <span class="metric-value">${Math.round(dimensions.storageTank.volume * 1000)} L</span>
            </div>
            <div class="metric">
                <span class="metric-label">Diameter:</span>
                <span class="metric-value">${dimensions.storageTank.diameter} m</span>
            </div>
            <div class="metric">
                <span class="metric-label">Height:</span>
                <span class="metric-value">${dimensions.storageTank.height} m</span>
            </div>
        </div>
        
        <div style="margin-bottom: 1rem;">
            <h4>〰️ Recharge Trench</h4>
            <div class="metric">
                <span class="metric-label">Length:</span>
                <span class="metric-value">${dimensions.rechargeTrench.length} m</span>
            </div>
            <div class="metric">
                <span class="metric-label">Width:</span>
                <span class="metric-value">${dimensions.rechargeTrench.width} m</span>
            </div>
            <div class="metric">
                <span class="metric-label">Depth:</span>
                <span class="metric-value">${dimensions.rechargeTrench.depth} m</span>
            </div>
        </div>
        
        <div>
            <h4>💧 First Flush Diverter</h4>
            <div class="metric">
                <span class="metric-label">Capacity:</span>
                <span class="metric-value">${dimensions.firstFlushDiverter.capacity} L</span>
            </div>
            <div class="metric">
                <span class="metric-label">Pipe Diameter:</span>
                <span class="metric-value">${dimensions.firstFlushDiverter.pipeDiameter} mm</span>
            </div>
        </div>
    `;
}

function displayCostResults(cost) {
    const container = document.getElementById('costResult');
    
    let breakdownHtml = '';
    cost.breakdown.forEach(item => {
        const essentialClass = item.essential ? 'status-high' : 'status-medium';
        const essentialText = item.essential ? 'Essential' : 'Optional';
        
        breakdownHtml += `
            <div style="display: flex; justify-content: space-between; align-items: center; margin: 0.5rem 0; padding: 0.5rem; background: white; border-radius: 5px;">
                <span>${item.item}</span>
                <div>
                    <span class="status-indicator ${essentialClass}">${essentialText}</span>
                    <strong style="margin-left: 10px;">₹${item.cost.toLocaleString()}</strong>
                </div>
            </div>
        `;
    });
    
    const paybackClass = cost.paybackPeriod <= 5 ? 'status-high' :
                        cost.paybackPeriod <= 10 ? 'status-medium' : 'status-low';
    
    const benefitClass = cost.benefitCostRatio >= 1.5 ? 'status-high' :
                        cost.benefitCostRatio >= 1.0 ? 'status-medium' : 'status-low';
    
    container.innerHTML = `
        <div class="metric">
            <span class="metric-label">Total Investment:</span>
            <span class="metric-value">₹${cost.totalCost.toLocaleString()}</span>
        </div>
        <div class="metric">
            <span class="metric-label">Annual Savings:</span>
            <span class="metric-value">₹${cost.annualSaving.toLocaleString()}</span>
        </div>
        <div class="metric">
            <span class="metric-label">Annual Maintenance:</span>
            <span class="metric-value">₹${cost.annualMaintenance.toLocaleString()}</span>
        </div>
        <div class="metric">
            <span class="metric-label">Payback Period:</span>
            <span class="status-indicator ${paybackClass}">${cost.paybackPeriod} years</span>
        </div>
        <div class="metric">
            <span class="metric-label">Benefit-Cost Ratio:</span>
            <span class="status-indicator ${benefitClass}">${cost.benefitCostRatio}</span>
        </div>
        <div class="metric">
            <span class="metric-label">Net Benefit (10 years):</span>
            <span class="metric-value ${cost.netBenefit10Years > 0 ? 'status-high' : 'status-low'}">
                ₹${cost.netBenefit10Years.toLocaleString()}
            </span>
        </div>
        
        <div style="margin: 1rem 0;">
            <h4>Cost Breakdown:</h4>
            ${breakdownHtml}
        </div>
    `;
}

function createRainfallChart(results) {
    const ctx = document.getElementById('rainfallChart').getContext('2d');
    const monthlyData = getMonthlyRainfall(results.runoff.annualRunoff * 12 / results.runoff.runoffCoefficient);
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Monthly Rainfall (mm)',
                data: Object.values(monthlyData),
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }, {
                label: 'Harvestable Water (m³)',
                data: Object.values(monthlyData).map(mm => 
                    (results.runoff.annualRunoff / 12).toFixed(2)
                ),
                type: 'line',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 2,
                fill: false,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Monthly Rainfall and Water Harvesting Potential'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Rainfall (mm)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Harvestable Water (m³)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

function createCostBenefitChart(results) {
    const ctx = document.getElementById('costBenefitChart').getContext('2d');
    
    const years = Array.from({length: 10}, (_, i) => `Year ${i + 1}`);
    const costs = years.map((_, i) => {
        if (i === 0) return results.cost.totalCost;
        return results.cost.annualMaintenance;
    });
    
    const benefits = years.map(() => results.cost.annualSaving);
    const cumulativeBenefits = benefits.map((_, i) => 
        benefits.slice(0, i + 1).reduce((sum, val) => sum + val, 0) - 
        costs.slice(0, i + 1).reduce((sum, val) => sum + val, 0)
    );
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: years,
            datasets: [{
                label: 'Annual Costs (₹)',
                data: costs,
                backgroundColor: 'rgba(255, 99, 132, 0.6)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            }, {
                label: 'Annual Benefits (₹)',
                data: benefits,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }, {
                label: 'Cumulative Net Benefit (₹)',
                data: cumulativeBenefits,
                type: 'line',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 3,
                fill: false,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '10-Year Cost-Benefit Analysis'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Amount (₹)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Net Benefit (₹)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}
