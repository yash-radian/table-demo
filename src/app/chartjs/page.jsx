'use client';

import { useState } from 'react';
import LiveCodeEditor from '@/components/LiveCodeEditor';

export default function ChartJSDemo()
{
	// State to store selected data from charts
	const [selectedChartData, setSelectedChartData] = useState([]);
	const [lastSelectionSource, setLastSelectionSource] = useState('');

	// Individual selection states for each chart
	const [barChartSelection, setBarChartSelection] = useState([]);
	const [lineChartSelection, setLineChartSelection] = useState([]);
	const [multiLineSelection, setMultiLineSelection] = useState([]);
	const [pieChartSelection, setPieChartSelection] = useState([]);
	const [foodChartSelection, setFoodChartSelection] = useState([]);
	const [scatterChartSelection, setScatterChartSelection] = useState([]);
	const [mixedChartSelection, setMixedChartSelection] = useState([]);
	const [areaChartSelection, setAreaChartSelection] = useState([]);
	const [doughnutSelection, setDoughnutSelection] = useState([]);
	const [ganttChartSelection, setGanttChartSelection] = useState([]);
	const [colorDemoSelection, setColorDemoSelection] = useState([]);

	// Generic function to create selection handlers
	const createSelectionHandler = (setSelection, chartName) => (newSelectedPoints) =>
	{
		setSelection(newSelectedPoints);
		// Convert to data format for display
		const selectedData = newSelectedPoints.map(pointId => ({
			pointId,
			chartName
		}));
		setSelectedChartData(selectedData);
		setLastSelectionSource(chartName);
	};

	// Generic function to create clear handlers
	const createClearHandler = (setSelection) => () =>
	{
		setSelection([]);
	};

	// Function to clear all selections
	const clearAllSelections = () =>
	{
		setBarChartSelection([]);
		setLineChartSelection([]);
		setMultiLineSelection([]);
		setPieChartSelection([]);
		setFoodChartSelection([]);
		setScatterChartSelection([]);
		setMixedChartSelection([]);
		setAreaChartSelection([]);
		setDoughnutSelection([]);
		setGanttChartSelection([]);
		setColorDemoSelection([]);
		setSelectedChartData([]);
		setLastSelectionSource('');
	};

	// Enterprise business data examples
	const salesPerformanceData = {
		labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
		datasets: [{
			label: 'Revenue (Millions)',
			data: [12.5, 18.2, 22.1, 28.7],
			backgroundColor: '#1E40AF',
		}]
	};

	const marketShareData = [
		[35, 32, 38, 42, 45, 41, 48, 52, 49, 55, 58, 62], // Our Company
		[28, 30, 27, 25, 23, 26, 22, 20, 23, 21, 19, 17], // Competitor A
		[20, 22, 21, 23, 24, 22, 21, 19, 20, 18, 17, 15], // Competitor B
	];

	const customerSegmentData = {
		labels: ['Enterprise', 'SMB', 'Startups', 'Government', 'Non-Profit'],
		datasets: [{
			label: 'Customer Distribution (%)',
			data: [45, 30, 15, 7, 3],
			backgroundColor: ['#1E40AF', '#7C3AED', '#059669', '#DC2626', '#EA580C'],
		}]
	};

	const performanceMetricsData = [
		[95.2, 97.1, 96.8, 98.2, 97.9, 96.5, 98.7, 99.1, 97.3, 98.8, 99.2, 98.5], // Uptime %
		[125, 142, 138, 156, 162, 149, 171, 183, 176, 194, 208, 195] // Response Time (ms)
	];

	// Food pricing data with detailed information
	const foodPricingData = {
		labels: ['Pizza', 'Burgers', 'Pasta', 'Salads', 'Desserts'],
		datasets: [{
			label: 'Average Price ($)',
			data: [18.50, 14.99, 16.25, 12.75, 8.95],
			backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
		}]
	};

	// Gantt chart data - project development timeline
	const ganttChartData = {
		labels: ['Requirements Analysis', 'UI/UX Design', 'Backend Development', 'Frontend Development', 'Testing & QA', 'Deployment'],
		datasets: [{
			label: 'Project Timeline',
			data: [12, 18, 25, 20, 15, 8], // Duration in days
			backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'],
			borderRadius: 4,
		}]
	};

	// Additional tooltip data for food items
	const foodTooltipData = {
		Pizza: { calories: 320, rating: 4.5, description: "Wood-fired margherita with fresh basil" },
		Burgers: { calories: 480, rating: 4.2, description: "Angus beef with crispy bacon" },
		Pasta: { calories: 390, rating: 4.7, description: "Fresh linguine with marinara sauce" },
		Salads: { calories: 220, rating: 4.3, description: "Mixed greens with vinaigrette" },
		Desserts: { calories: 285, rating: 4.8, description: "Chocolate lava cake with vanilla ice cream" }
	};

	// Custom tooltip for food pricing
	const foodCustomTooltip = {
		title: (context) =>
		{
			return `🍽️ ${context[0]?.label || ''}`;
		},
		label: (context, tooltipData) =>
		{
			const itemName = context.label;
			const price = context.parsed;
			return `💰 Price: $${price.toFixed(2)}`;
		},
		afterLabel: (context, tooltipData) =>
		{
			const itemName = context.label;
			const itemInfo = tooltipData?.[itemName];
			if (itemInfo)
			{
				return [
					`🔥 Calories: ${itemInfo.calories}`,
					`⭐ Rating: ${itemInfo.rating}/5`,
					`📝 ${itemInfo.description}`
				];
			}
			return [];
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
			{/* Header */}
			<div className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-6">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">
								Chart.js Analytics Dashboard
							</h1>
						</div>
						<div className="flex space-x-4">
							<button
								onClick={() => window.location.href = '/performance'}
								className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
							>
								Performance Test
							</button>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

				{/* Selection Display */}
				{selectedChartData.length > 0 && (
					<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
						<div className="flex justify-between items-center mb-4">
							<h3 className="text-xl font-semibold text-gray-900">
								📊 Selected Data {lastSelectionSource && `from "${lastSelectionSource}"`}
							</h3>
							<button
								onClick={clearAllSelections}
								className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors"
							>
								Clear All Selections
							</button>
						</div>
						<div className="bg-gray-50 rounded-lg p-4 max-h-60 overflow-auto">
							<pre className="text-sm text-gray-800">
								{JSON.stringify(selectedChartData, null, 2)}
							</pre>
						</div>
						<p className="text-sm text-gray-600 mt-3">
							💡 Tip: Selection state is now managed externally.
							Click "Clear All Selections" to reset all chart selections at once.
						</p>
					</div>
				)}

				<div className="space-y-8">

					{/* 1. Bar Chart */}
					<LiveCodeEditor
						title="1. Bar Chart"
						description="Simple bar chart with customizable colors and labels"
						initialData={salesPerformanceData}
						selectedPoints={barChartSelection}
						onSelectionChange={createSelectionHandler(setBarChartSelection, 'Bar Chart')}
						onClearSelection={createClearHandler(setBarChartSelection)}
						initialCode={`const barData = {
  labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
  datasets: [{
    label: 'Revenue (Millions)',
    data: [12.5, 18.2, 22.1, 28.7],
    backgroundColor: '#1E40AF',
  }]
};

<Chart
  chartType="bar"
  data={barData}
  xlabel="Quarter"
  ylabel="Revenue (Millions USD)"
  enableSelection={true}
  selectionColor="#DC2626"
/>`}
					/>

					{/* 2. Line Chart */}
					<LiveCodeEditor
						title="2. Line Chart (Single Dataset)"
						description="Single line chart with markers and selection"
						initialData={[35, 32, 38, 42, 45, 41, 48, 52]}
						selectedPoints={lineChartSelection}
						onSelectionChange={createSelectionHandler(setLineChartSelection, 'Line Chart')}
						onClearSelection={createClearHandler(setLineChartSelection)}
						initialCode={`const lineData = [35, 32, 38, 42, 45, 41, 48, 52];

<Chart
  chartType="line"
  data={lineData}
  xlabel="Month"
  ylabel="Performance (%)"
  enableSelection={true}
  colors={['#059669']}
  selectionColor="#8B5CF6"
/>`}
					/>

					{/* 3. Multi-Dataset Line Chart */}
					<LiveCodeEditor
						title="3. Multi-Dataset Line Chart"
						description="Multiple line series with different colors"
						initialData={marketShareData}
						selectedPoints={multiLineSelection}
						onSelectionChange={createSelectionHandler(setMultiLineSelection, 'Multi-Line Chart')}
						onClearSelection={createClearHandler(setMultiLineSelection)}
						initialCode={`const multiLineData = [
  [35, 32, 38, 42, 45, 41, 48, 52], // Our Company
  [28, 30, 27, 25, 23, 26, 22, 20], // Competitor A
  [20, 22, 21, 23, 24, 22, 21, 19], // Competitor B
];

<Chart
  chartType="line"
  data={multiLineData}
  xlabel="Month"
  ylabel="Market Share (%)"
  enableSelection={true}
  colors={['#1E40AF', '#DC2626', '#F59E0B']}
  selectionColor="#EC4899"
/>`}
					/>

					{/* 4. Pie Chart with Selection Callback */}
					<LiveCodeEditor
						title="4. Pie Chart with Selection Callbacks"
						description="Pie chart that passes selected data to parent component"
						initialData={customerSegmentData}
						selectedPoints={pieChartSelection}
						onSelectionChange={createSelectionHandler(setPieChartSelection, 'Pie Chart')}
						onClearSelection={createClearHandler(setPieChartSelection)}
						initialCode={`const pieData = {
  labels: ['Enterprise', 'SMB', 'Startups', 'Government'],
  datasets: [{
    label: 'Customer Distribution',
    data: [45, 30, 15, 10],
    backgroundColor: ['#1E40AF', '#7C3AED', '#059669', '#DC2626'],
  }]
};

<Chart
  chartType="pie"
  data={pieData}
  enableSelection={true}
  height={350}
  selectionColor="#F59E0B"
  showPieLabels={true}
  showPiePercentages={true}
  onSelectionChange={onSelectionChange}
/>`}
					/>

					{/* 5. Food Pricing with Custom Tooltips */}
					<LiveCodeEditor
						title="5. Custom Tooltips Example"
						description="Bar chart with rich tooltip information including calories and ratings"
						initialData={foodPricingData}
						selectedPoints={foodChartSelection}
						onSelectionChange={createSelectionHandler(setFoodChartSelection, 'Food Chart')}
						onClearSelection={createClearHandler(setFoodChartSelection)}
						initialCode={`const foodData = {
  labels: ['Pizza', 'Burgers', 'Pasta', 'Salads', 'Desserts'],
  datasets: [{
    label: 'Average Price ($)',
    data: [18.50, 14.99, 16.25, 12.75, 8.95],
    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
  }]
};

const tooltipData = {
  Pizza: { calories: 320, rating: 4.5, description: "Wood-fired margherita with fresh basil" },
  Burgers: { calories: 480, rating: 4.2, description: "Angus beef with crispy bacon" },
  Pasta: { calories: 390, rating: 4.7, description: "Fresh linguine with marinara sauce" },
  Salads: { calories: 220, rating: 4.3, description: "Mixed greens with vinaigrette" },
  Desserts: { calories: 285, rating: 4.8, description: "Chocolate lava cake with vanilla ice cream" }
};

const customTooltip = {
  title: (context) => \`🍽️ \${context[0]?.label || ''}\`,
  label: (context) => \`💰 Price: $\${context.parsed.toFixed(2)}\`,
  afterLabel: (context, tooltipData) => {
    const itemInfo = tooltipData?.[context.label];
    return itemInfo ? [
      \`🔥 Calories: \${itemInfo.calories}\`,
      \`⭐ Rating: \${itemInfo.rating}/5\`,
      \`📝 \${itemInfo.description}\`
    ] : [];
  }
};

<Chart
  chartType="bar"
  data={foodData}
  xlabel="Food Items"
  ylabel="Price ($)"
  enableSelection={true}
  selectionColor="#FF6B6B"
  customTooltip={customTooltip}
  tooltipData={tooltipData}
  onSelectionChange={onSelectionChange}
/>`}
					/>

					{/* 6. Scatter Plot */}
					<LiveCodeEditor
						title="5. Scatter Plot"
						description="X/Y coordinate plotting for correlation analysis"
						initialData={[[25, 30, 35, 40, 45], [15, 25, 20, 30, 28]]}
						selectedPoints={scatterChartSelection}
						onSelectionChange={createSelectionHandler(setScatterChartSelection, 'Scatter Plot')}
						onClearSelection={createClearHandler(setScatterChartSelection)}
						initialCode={`const scatterData = [
  [25, 30, 35, 40, 45], // X coordinates
  [15, 25, 20, 30, 28], // Y coordinates
];

<Chart
  chartType="scatter"
  data={scatterData}
  xlabel="Budget (Thousands)"
  ylabel="ROI (%)"
  enableSelection={true}
  colors={['#8B5CF6']}
  selectionColor="#10B981"
/>`}
					/>

					{/* 7. Mixed Chart */}
					<LiveCodeEditor
						title="6. Mixed Chart Types"
						description="Combine different chart types in one visualization"
						initialData={{
							labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
							datasets: [
								{
									type: 'line',
									label: 'Uptime %',
									data: [95, 97, 96, 98, 97, 96],
									borderColor: '#059669',
									backgroundColor: 'rgba(5, 150, 105, 0.1)',
									fill: false,
								},
								{
									type: 'bar',
									label: 'Response Time (ms)',
									data: [125, 142, 138, 156, 162, 149],
									backgroundColor: 'blue',
									borderColor: 'blue',
								}
							]
						}}
						selectedPoints={mixedChartSelection}
						onSelectionChange={createSelectionHandler(setMixedChartSelection, 'Mixed Chart')}
						onClearSelection={createClearHandler(setMixedChartSelection)}
						initialCode={`const mixedData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      type: 'line',
      label: 'Uptime %',
      data: [95, 97, 96, 98, 97, 96],
      borderColor: '#059669',
      backgroundColor: 'rgba(5, 150, 105, 0.1)',
      fill: false,
    },
    {
      type: 'bar', 
      label: 'Response Time (ms)',
      data: [125, 142, 138, 156, 162, 149],
      backgroundColor: 'blue',
      borderColor: 'blue',
    }
  ]
};

<Chart
  chartType="bar"
  data={mixedData}
  xlabel="Month"
  ylabel="Performance Metrics"
  enableSelection={true}
  selectionColor="#3B82F6"
/>`}
					/>

					{/* 8. Area Chart */}
					<LiveCodeEditor
						title="7. Area Chart"
						description="Filled area chart for trend visualization"
						initialData={[10, 25, 35, 45, 55, 40, 30, 50]}
						selectedPoints={areaChartSelection}
						onSelectionChange={createSelectionHandler(setAreaChartSelection, 'Area Chart')}
						onClearSelection={createClearHandler(setAreaChartSelection)}
						initialCode={`const areaData = [10, 25, 35, 45, 55, 40, 30, 50];

<Chart
  chartType="area"
  data={areaData}
  xlabel="Time Period"
  ylabel="Growth Rate"
  enableSelection={true}
  colors={['#3B82F6']}
  selectionColor="#F59E0B"
/>`}
					/>

					{/* 9. Doughnut Chart with Labels */}
					<LiveCodeEditor
						title="9. Doughnut Chart with Labels & Percentages"
						description="Doughnut chart displaying labels and percentages on chart"
						initialData={customerSegmentData}
						selectedPoints={doughnutSelection}
						onSelectionChange={createSelectionHandler(setDoughnutSelection, 'Doughnut Chart')}
						onClearSelection={createClearHandler(setDoughnutSelection)}
						initialCode={`const doughnutData = {
  labels: ['Enterprise', 'SMB', 'Startups', 'Gov'],
  datasets: [{
    label: 'Revenue Distribution',
    data: [45, 30, 15, 10],
    backgroundColor: ['#059669', '#7C3AED', '#F59E0B', '#DC2626'],
  }]
};

<Chart
  chartType="doughnut"
  data={doughnutData}
  enableSelection={true}
  height={350}
  selectionColor="#EC4899"
  showPieLabels={true}
  showPiePercentages={true}
  onSelectionChange={onSelectionChange}
/>`}
					/>

					{/* 10. Gantt Chart Example */}
					<LiveCodeEditor
						title="10. Gantt Chart (Project Timeline)"
						description="Interactive project timeline showing development phases with actual dates on timeline"
						initialData={{ ...ganttChartData, title: "Gantt Chart Timeline" }}
						selectedPoints={ganttChartSelection}
						onSelectionChange={createSelectionHandler(setGanttChartSelection, 'Gantt Chart')}
						onClearSelection={createClearHandler(setGanttChartSelection)}
						initialCode={`// Gantt chart - project development timeline with date-based timeline
const ganttData = {
  labels: [
    'Requirements Analysis',
    'UI/UX Design', 
    'Backend Development',
    'Frontend Development',
    'Testing & QA',
    'Deployment'
  ],
  datasets: [{
    label: 'Project Timeline',
    data: [12, 18, 25, 20, 15, 8], // Duration in days
    backgroundColor: [
      '#3B82F6', // Blue - Requirements
      '#10B981', // Green - Design  
      '#F59E0B', // Orange - Backend
      '#EF4444', // Red - Frontend
      '#8B5CF6', // Purple - Testing
      '#06B6D4'  // Cyan - Deployment
    ],
    borderRadius: 4,
  }]
};

<Chart
  chartType="bar"
  data={ganttData}
  title="Gantt Chart Timeline"
  xlabel="Project Timeline (Dates)"
  ylabel="Development Phases"
  enableSelection={true}
  selectionColor="#DC2626"
  height={400}
  enableHoverStyles={true}
/>`}
					/>

					{/* 11. Custom Selection Color */}
					<LiveCodeEditor
						title="11. Custom Selection Color"
						description="Try different colors: #10B981 (green), #8B5CF6 (purple), #F59E0B (orange), #EC4899 (pink)"
						initialData={salesPerformanceData}
						selectedPoints={colorDemoSelection}
						onSelectionChange={createSelectionHandler(setColorDemoSelection, 'Color Demo')}
						onClearSelection={createClearHandler(setColorDemoSelection)}
						initialCode={`const colorDemo = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [{
    label: 'Sales Performance',
    data: [25, 35, 45, 55, 30],
    backgroundColor: '#3B82F6',
  }]
};

// Try different selection colors:
// #10B981 (green), #8B5CF6 (purple), #F59E0B (orange), #EC4899 (pink)

<Chart
  chartType="bar"
  data={colorDemo}
  xlabel="Month"
  ylabel="Sales ($K)"
  enableSelection={true}
  selectionColor="#10B981"
  enableHoverStyles={true}
  hoverBackgroundColor="#1D4ED8"
  hoverBorderColor="#1E40AF"
  height={300}
/>`}
					/>
				</div>
			</div>
		</div>
	);
}