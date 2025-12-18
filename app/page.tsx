'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';

interface Scenario {
  id: string;
  name: string;
  description: string;
  woodPriceImpact: number;
  methaneAvailabilityImpact: number;
  demandImpact: number;
  regulatoryImpact: string;
}

const scenarios: Scenario[] = [
  {
    id: 'baseline',
    name: 'Baseline Operations',
    description: 'Current market conditions with balanced feedstock mix',
    woodPriceImpact: 0,
    methaneAvailabilityImpact: 0,
    demandImpact: 0,
    regulatoryImpact: 'none'
  },
  {
    id: 'wood-spike',
    name: 'European Wood Price Spike',
    description: 'Increased demand from European markets drives up wood pellet prices by 40%',
    woodPriceImpact: 40,
    methaneAvailabilityImpact: 0,
    demandImpact: 0,
    regulatoryImpact: 'none'
  },
  {
    id: 'dairy-partnership',
    name: 'New Dairy Partnership',
    description: 'Large dairy operation signs 5-year methane supply agreement',
    woodPriceImpact: 0,
    methaneAvailabilityImpact: 30,
    demandImpact: 0,
    regulatoryImpact: 'positive'
  },
  {
    id: 'policy-change',
    name: 'Renewable Energy Incentives',
    description: 'Government introduces carbon credits for methane capture projects',
    woodPriceImpact: 0,
    methaneAvailabilityImpact: 20,
    demandImpact: 15,
    regulatoryImpact: 'positive'
  },
  {
    id: 'forestry-disruption',
    name: 'Forestry Season Disruption',
    description: 'Extended fire season limits forestry operations',
    woodPriceImpact: 25,
    methaneAvailabilityImpact: 0,
    demandImpact: -5,
    regulatoryImpact: 'none'
  },
  {
    id: 'combined-shock',
    name: 'Market Volatility Event',
    description: 'Multiple factors: wood prices up, new regulations, supply chain issues',
    woodPriceImpact: 30,
    methaneAvailabilityImpact: -10,
    demandImpact: -8,
    regulatoryImpact: 'negative'
  }
];

interface FeedstockMix {
  wood: number;
  methane: number;
}

interface Metrics {
  costPerMWh: number;
  emissionsPerMWh: number;
  reliabilityScore: number;
  totalCapacity: number;
}

export default function Home() {
  const [selectedScenario, setSelectedScenario] = useState<string>('baseline');
  const [currentMix, setCurrentMix] = useState<FeedstockMix>({ wood: 60, methane: 40 });
  const [optimizedMix, setOptimizedMix] = useState<FeedstockMix>({ wood: 60, methane: 40 });

  const scenario = scenarios.find(s => s.id === selectedScenario);

  // Base costs and emissions (USD per MWh, kg CO2e per MWh)
  const BASE_COST_WOOD = 45;
  const BASE_COST_METHANE = 32;
  const BASE_EMISSIONS_WOOD = 25;
  const BASE_EMISSIONS_METHANE = 8;

  const optimizeFeedstockMix = useCallback((scenario: Scenario) => {
    let newWood = currentMix.wood;
    let newMethane = currentMix.methane;

    // Optimize based on cost efficiency
    const woodAdvantage = scenario.woodPriceImpact - scenario.methaneAvailabilityImpact;
    
    if (woodAdvantage < -10) {
      // Methane is more advantageous
      newWood = Math.max(30, currentMix.wood - 15);
      newMethane = Math.min(70, currentMix.methane + 15);
    } else if (woodAdvantage > 10) {
      // Wood is more advantageous
      newWood = Math.min(70, currentMix.wood + 15);
      newMethane = Math.max(30, currentMix.methane - 15);
    }

    // Adjust for regulatory environment
    if (scenario.regulatoryImpact === 'positive') {
      newMethane = Math.min(80, newMethane + 10);
      newWood = Math.max(20, newWood - 10);
    } else if (scenario.regulatoryImpact === 'negative') {
      newWood = Math.min(80, newWood + 10);
      newMethane = Math.max(20, newMethane - 10);
    }

    const total = newWood + newMethane;
    setOptimizedMix({
      wood: Math.round((newWood / total) * 100),
      methane: Math.round((newMethane / total) * 100)
    });
  }, [currentMix]);

  // Calculate metrics using useMemo to avoid setState in effect
  const metrics = useMemo((): Metrics => {
    if (!scenario) {
      return {
        costPerMWh: 0,
        emissionsPerMWh: 0,
        reliabilityScore: 0,
        totalCapacity: 0
      };
    }

    const adjustedWoodCost = BASE_COST_WOOD * (1 + scenario.woodPriceImpact / 100);
    const adjustedMethaneCost = BASE_COST_METHANE * (1 + scenario.methaneAvailabilityImpact / 100);
    
    const adjustedWoodEmissions = BASE_EMISSIONS_WOOD;
    const adjustedMethaneEmissions = BASE_EMISSIONS_METHANE - (scenario.regulatoryImpact === 'positive' ? 2 : 0);

    const totalCost = (currentMix.wood / 100 * adjustedWoodCost) + (currentMix.methane / 100 * adjustedMethaneCost);
    const totalEmissions = (currentMix.wood / 100 * adjustedWoodEmissions) + (currentMix.methane / 100 * adjustedMethaneEmissions);
    
    // Reliability based on feedstock diversity and capacity
    const diversityFactor = 1 - Math.abs(currentMix.wood - currentMix.methane) / 100;
    const scenarioReliability = 100 - Math.max(0, (scenario.woodPriceImpact + scenario.methaneAvailabilityImpact) * 0.5);
    const reliabilityScore = diversityFactor * scenarioReliability;

    // Total capacity in MW
    const totalCapacity = 50 * (1 + scenario.demandImpact / 100);

    return {
      costPerMWh: Math.round(totalCost),
      emissionsPerMWh: Math.round(totalEmissions),
      reliabilityScore: Math.round(reliabilityScore),
      totalCapacity: Math.round(totalCapacity)
    };
  }, [scenario, currentMix]);

  // Optimize mix based on scenario changes
  useEffect(() => {
    if (scenario) {
      optimizeFeedstockMix(scenario);
    }
  }, [scenario, optimizeFeedstockMix]);

  const applyOptimizedMix = () => {
    setCurrentMix(optimizedMix);
  };

  const resetToBaseline = () => {
    setSelectedScenario('baseline');
    setCurrentMix({ wood: 60, methane: 40 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 font-sans">
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Agrion Energy: Dual-Feedstock Scenario Modeler
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore how the Agrion Energy dual-feedstock strategy creates competitive advantages through 
            supply chain resilience, optimized economics, and enhanced environmental credentials.
          </p>
        </div>

        {/* Scenario Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Market Scenarios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scenarios.map((scenario) => (
              <div
                key={scenario.id}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedScenario === scenario.id
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-white hover:border-green-300'
                }`}
                onClick={() => setSelectedScenario(scenario.id)}
              >
                <h3 className="font-semibold mb-2">{scenario.name}</h3>
                <p className="text-sm text-gray-600">{scenario.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Feedstock Mix Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Current Mix */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Current Feedstock Mix</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Wood Pellets</span>
                  <span className="font-semibold">{currentMix.wood}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="80"
                  value={currentMix.wood}
                  onChange={(e) => setCurrentMix({
                    wood: parseInt(e.target.value),
                    methane: 100 - parseInt(e.target.value)
                  })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>Methane</span>
                  <span className="font-semibold">{currentMix.methane}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="80"
                  value={currentMix.methane}
                  onChange={(e) => setCurrentMix({
                    wood: 100 - parseInt(e.target.value),
                    methane: parseInt(e.target.value)
                  })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
            
            <div className="mt-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Wood Pellets</span>
                <span>Methane</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-6 relative overflow-hidden">
                <div
                  className="bg-amber-500 h-full transition-all duration-500"
                  style={{ width: `${currentMix.wood}%` }}
                ></div>
                <div
                  className="bg-blue-500 h-full absolute top-0 transition-all duration-500"
                  style={{ width: `${currentMix.methane}%`, left: `${currentMix.wood}%` }}
                ></div>
              </div>
            </div>

            <button
              onClick={applyOptimizedMix}
              className="mt-4 w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
            >
              Apply AI-Optimized Mix
            </button>
          </div>

          {/* Metrics Dashboard */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Performance Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">${metrics.costPerMWh}</div>
                <div className="text-sm text-gray-600">Cost per MWh</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{metrics.emissionsPerMWh}kg</div>
                <div className="text-sm text-gray-600">CO₂e per MWh</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{metrics.reliabilityScore}%</div>
                <div className="text-sm text-gray-600">Reliability Score</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{metrics.totalCapacity}MW</div>
                <div className="text-sm text-gray-600">Total Capacity</div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Optimized Mix for This Scenario</h4>
              <div className="flex justify-between">
                <span>Wood Pellets: {optimizedMix.wood}%</span>
                <span>Methane: {optimizedMix.methane}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Competitive Advantages */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold mb-6">Competitive Advantages Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 border-l-4 border-green-500">
              <h4 className="font-semibold text-green-700 mb-2">Supply Chain Resilience</h4>
              <p className="text-sm text-gray-600">
                Dual-feedstock approach eliminates single points of failure. Operations continue 
                at near-full capacity even if one feedstock faces constraints.
              </p>
              <div className="mt-2 text-xs text-green-600">
                Reliability: {metrics.reliabilityScore}% (vs 65% single-feedstock)
              </div>
            </div>
            
            <div className="p-4 border-l-4 border-blue-500">
              <h4 className="font-semibold text-blue-700 mb-2">Optimized Economics</h4>
              <p className="text-sm text-gray-600">
                Dynamic optimization based on market conditions enables competitive energy 
                pricing regardless of commodity fluctuations.
              </p>
              <div className="mt-2 text-xs text-blue-600">
                Cost Stability: ±$5/MWh (vs ±$15 single-feedstock)
              </div>
            </div>
            
            <div className="p-4 border-l-4 border-purple-500">
              <h4 className="font-semibold text-purple-700 mb-2">Enhanced Environmental Impact</h4>
              <p className="text-sm text-gray-600">
                Combines methane capture with wood waste utilization, delivering compelling 
                sustainability narrative through emission prevention.
              </p>
              <div className="mt-2 text-xs text-purple-600">
                Emissions: {metrics.emissionsPerMWh}kg CO₂e/MWh (vs 35kg single-feedstock)
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 flex justify-center space-x-4">
          <button
            onClick={resetToBaseline}
            className="bg-gray-600 text-white py-2 px-6 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Reset to Baseline
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>© 2024 Agrion Energy - Powering Tomorrow with Sustainable Innovation</p>
        </div>
      </main>
    </div>
  );
}