'use client';

import LivePlotlyEditor from '@/components/LivePlotlyEditor';

export default function PlotlyDemo()
{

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

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
			{/* Header */}
			<div className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-6">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">
								Plotly.js Analytics Dashboard
							</h1>
							<p className="text-gray-600 mt-2">
								High-performance interactive charts with advanced selection capabilities
							</p>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

				<div className="space-y-8">

					{/* 1. Bar Chart */}
					<LivePlotlyEditor
						title="1. Bar Chart"
						description="Interactive bar chart with hover and selection features"
						initialData={salesPerformanceData}
						initialCode={`const barData = {
  labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
  datasets: [{
    label: 'Revenue (Millions)',
    data: [12.5, 18.2, 22.1, 28.7],
    backgroundColor: '#1E40AF',
  }]
};

<PlotlyChart
  chartType="bar"
  data={barData}
  xlabel="Quarter"
  ylabel="Revenue (Millions USD)"
  enableSelection={true}
  selectionColor="#DC2626"
/>`}
					/>

					{/* 2. Line Chart */}
					<LivePlotlyEditor
						title="2. Line Chart (Single Dataset)"
						description="Single line chart with markers and drag selection"
						initialData={[35, 32, 38, 42, 45, 41, 48, 52]}
						initialCode={`const lineData = [35, 32, 38, 42, 45, 41, 48, 52];

<PlotlyChart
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
					<LivePlotlyEditor
						title="3. Multi-Dataset Line Chart"
						description="Multiple line series with different colors and selection"
						initialData={marketShareData}
						initialCode={`const multiLineData = [
  [35, 32, 38, 42, 45, 41, 48, 52], // Our Company
  [28, 30, 27, 25, 23, 26, 22, 20], // Competitor A
  [20, 22, 21, 23, 24, 22, 21, 19], // Competitor B
];

<PlotlyChart
  chartType="line"
  data={multiLineData}
  xlabel="Month"
  ylabel="Market Share (%)"
  enableSelection={true}
  colors={['#1E40AF', '#DC2626', '#F59E0B']}
  selectionColor="#EC4899"
/>`}
					/>

					{/* 4. Pie Chart */}
					<LivePlotlyEditor
						title="4. Pie Chart"
						description="Interactive pie chart with hover tooltips and selection"
						initialData={customerSegmentData}
						initialCode={`const pieData = {
  labels: ['Enterprise', 'SMB', 'Startups', 'Government'],
  datasets: [{
    label: 'Customer Distribution',
    data: [45, 30, 15, 10],
    backgroundColor: ['#1E40AF', '#7C3AED', '#059669', '#DC2626'],
  }]
};

<PlotlyChart
  chartType="pie"
  data={pieData}
  enableSelection={true}
  height={350}
  selectionColor="#F59E0B"
/>`}
					/>

					{/* 5. Scatter Plot */}
					<LivePlotlyEditor
						title="5. Scatter Plot"
						description="Interactive scatter plot with zoom and selection tools"
						initialData={[[25, 30, 35, 40, 45], [15, 25, 20, 30, 28]]}
						initialCode={`const scatterData = [
  [25, 30, 35, 40, 45], // X coordinates
  [15, 25, 20, 30, 28], // Y coordinates
];

<PlotlyChart
  chartType="scatter"
  data={scatterData}
  xlabel="Budget (Thousands)"
  ylabel="ROI (%)"
  enableSelection={true}
  colors={['#8B5CF6']}
  selectionColor="#10B981"
/>`}
					/>

					{/* 6. Mixed Chart */}
					<LivePlotlyEditor
						title="6. Mixed Chart Types"
						description="Combine different chart types in one visualization"
						initialData={performanceMetricsData}
						initialCode={`const mixedData = [
  [95, 97, 96, 98, 97, 96], // Uptime % (line)
  [125, 142, 138, 156, 162, 149] // Response Time (bar)
];

<PlotlyChart
  chartType="line"
  chartTypes={['line', 'bar']}
  data={mixedData}
  xlabel="Month"
  ylabel="Performance Metrics"
  enableSelection={true}
  colors={['#059669', '#DC2626']}
  selectionColor="#3B82F6"
/>`}
					/>

					{/* 7. Area Chart */}
					<LivePlotlyEditor
						title="7. Area Chart"
						description="Filled area chart with gradient effects and selection"
						initialData={[10, 25, 35, 45, 55, 40, 30, 50]}
						initialCode={`const areaData = [10, 25, 35, 45, 55, 40, 30, 50];

<PlotlyChart
  chartType="area"
  data={areaData}
  xlabel="Time Period"
  ylabel="Growth Rate"
  enableSelection={true}
  colors={['#3B82F6']}
  selectionColor="#F59E0B"
/>`}
					/>

					{/* 8. Doughnut Chart */}
					<LivePlotlyEditor
						title="8. Doughnut Chart"
						description="Pie chart with hollow center and interactive legend"
						initialData={customerSegmentData}
						initialCode={`const doughnutData = {
  labels: ['Enterprise', 'SMB', 'Startups', 'Gov'],
  datasets: [{
    label: 'Revenue Distribution',
    data: [45, 30, 15, 10],
    backgroundColor: ['#059669', '#7C3AED', '#F59E0B', '#DC2626'],
  }]
};

<PlotlyChart
  chartType="doughnut"
  data={doughnutData}
  enableSelection={true}
  height={350}
  selectionColor="#EC4899"
/>`}
					/>

					{/* 9. Custom Selection Color */}
					<LivePlotlyEditor
						title="🎨 9. Custom Selection Color"
						description="Try different colors: #10B981 (green), #8B5CF6 (purple), #F59E0B (orange), #EC4899 (pink)"
						initialData={salesPerformanceData}
						initialCode={`const colorDemo = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [{
    label: 'Sales Performance',
    data: [25, 35, 45, 55, 30],
    backgroundColor: '#3B82F6',
  }]
};

// Try changing selectionColor to:
// #10B981 (green), #8B5CF6 (purple), #F59E0B (orange), #EC4899 (pink)

<PlotlyChart
  chartType="bar"
  data={colorDemo}
  xlabel="Month"
  ylabel="Sales ($K)"
  enableSelection={true}
  selectionColor="#10B981"
  height={300}
/>`}
					/>

					{/* Plotly-specific features */}
					<LivePlotlyEditor
						title="🚀 10. Advanced Plotly Features"
						description="Plotly-specific features: zooming, panning, crossfilter-style selections"
						initialData={[
							[1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
							[10, 8, 13, 9, 11, 14, 6, 4, 12, 21]
						]}
						initialCode={`const advancedData = [
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], // X values
  [10, 8, 13, 9, 11, 14, 6, 4, 12, 21] // Y values
];

<PlotlyChart
  chartType="scatter"
  data={advancedData}
  xlabel="Time (Hours)"
  ylabel="Temperature (°C)"
  enableSelection={true}
  colors={['#6366F1']}
  selectionColor="#F59E0B"
  title="Interactive Temperature Data"
/>`}
					/>
				</div>
			</div>
		</div>
	);
}