# Agrion Energy: Dual-Feedstock Scenario Modeling Tool

## Overview

Agrion Energy's dual-feedstock scenario modeling tool demonstrates how our competitive advantages are created through supply chain resilience, optimized economics, and enhanced environmental credentials. This interactive web application allows users to explore various market scenarios and understand how our dual-feedstock strategy (wood pellets + methane capture) provides superior performance compared to single-feedstock competitors.

## Key Features

### 🎯 Scenario Modeling
- **Market Scenarios**: Simulate various market conditions including:
  - European Wood Price Spikes
  - New Dairy Partnerships
  - Renewable Energy Policy Changes
  - Forestry Season Disruptions
  - Combined Market Volatility Events

### 📊 Real-Time Analytics
- **Cost Optimization**: Track cost per MWh under different scenarios
- **Emissions Impact**: Monitor environmental performance (kg CO₂e per MWh)
- **Reliability Scoring**: Measure operational resilience
- **Capacity Planning**: View total generation capacity

### 🔄 Dynamic Feedstock Mix Optimization
- **Interactive Controls**: Adjust wood pellet vs. methane ratios
- **AI-Optimized Recommendations**: See optimal feedstock mix for each scenario
- **One-Click Optimization**: Apply recommended mix instantly

### 🏆 Competitive Advantage Analysis
- **Supply Chain Resilience**: Visualize reliability improvements over single-feedstock approaches
- **Economic Stability**: Compare cost volatility with competitors
- **Environmental Leadership**: Demonstrate superior emissions performance

## Technology Stack

- **Frontend**: Next.js 16 with React 19
- **Styling**: Tailwind CSS 4
- **TypeScript**: Full type safety
- **State Management**: React hooks (useState, useEffect)

## Getting Started

### Prerequisites
- Node.js 20 or higher
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd agrion-energy-scenario-modeler
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm run start
```

## How to Use

### 1. Select a Scenario
Choose from six predefined market scenarios to see how different conditions affect Agrion's operations.

### 2. Adjust Feedstock Mix
Use the interactive sliders to manually adjust the percentage of wood pellets vs. methane in your energy production mix.

### 3. Apply AI Optimization
Click "Apply AI-Optimized Mix" to automatically adjust your feedstock ratio based on the selected scenario's market conditions.

### 4. Monitor Performance
Track key metrics including:
- Cost per MWh
- Emissions per MWh  
- Reliability score
- Total capacity

### 5. Analyze Competitive Advantages
Review the three pillars of Agrion's competitive advantage and how they perform under different scenarios.

## Scenarios Explained

### Baseline Operations
Current market conditions with balanced feedstock mix (60% wood, 40% methane).

### European Wood Price Spike
Simulates 40% increase in wood pellet prices due to European export demand. Shows how Agrion can shift to methane to maintain cost competitiveness.

### New Dairy Partnership
Models the impact of securing a major dairy operation's methane supply, increasing methane availability by 30%.

### Renewable Energy Incentives
Demonstrates how government carbon credits for methane capture improve economics and increase demand by 15%.

### Forestry Season Disruption
Tests resilience during extended fire seasons that limit forestry operations and increase wood costs.

### Market Volatility Event
Simulates multiple simultaneous challenges including price increases, supply constraints, and regulatory changes.

## Business Insights

### Supply Chain Resilience
- **Single-feedstock reliability**: 65%
- **Agrion's dual-feedstock reliability**: Up to 95%
- **Key benefit**: Operations continue even when one feedstock faces constraints

### Economic Optimization
- **Single-feedstock cost volatility**: ±$15/MWh
- **Agrion's cost stability**: ±$5/MWh
- **Key benefit**: Competitive pricing regardless of commodity market fluctuations

### Environmental Leadership
- **Single-feedstock emissions**: ~35kg CO₂e/MWh
- **Agrion's optimized emissions**: 8-25kg CO₂e/MWh
- **Key benefit**: Combines methane capture with wood waste utilization

## Architecture

The application uses a client-side architecture with:

- **State Management**: React hooks for scenario selection, feedstock mix, and metrics
- **Real-time Calculations**: Dynamic cost, emissions, and reliability calculations
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Interactive UI**: Range sliders, clickable scenario cards, and visual feedstock mix representation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

© 2024 Agrion Energy - Powering Tomorrow with Sustainable Innovation

---

**Built with sustainability and innovation in mind** 🌍⚡