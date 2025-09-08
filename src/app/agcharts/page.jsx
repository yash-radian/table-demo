'use client';

import { useState } from 'react';
import AgChart from '@/components/AgChart';

export default function AgChartsDemo() {
	const [selectedData, setSelectedData] = useState([]);

	const handleSelectionChange = (data) => {
		setSelectedData(data);
		console.log('Selected points:', data);
	};

	// Enterprise business data examples - same as Chart.js for comparison
	const salesPerformanceData = {
		labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
		datasets: [{
			label: 'Revenue (Millions)',
			data: [12.5, 18.2, 22.1, 28.7],
			backgroundColor: '#059669',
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
			backgroundColor: ['#059669', '#7C3AED', '#DC2626', '#F59E0B', '#EC4899'],
		}]
	};

	const performanceMetricsData = [
		[95.2, 97.1, 96.8, 98.2, 97.9, 96.5, 98.7, 99.1, 97.3, 98.8, 99.2, 98.5], // Uptime %
		[125, 142, 138, 156, 162, 149, 171, 183, 176, 194, 208, 195] // Response Time (ms)
	];

	// Additional AG Charts specific data
	const regionAnalysisData = [
		[2.1, 2.8, 3.2, 3.7, 4.1, 4.5, 4.8, 5.2, 5.6, 6.0, 6.3, 6.8], // North America
		[1.8, 2.2, 2.6, 3.0, 3.3, 3.7, 4.0, 4.4, 4.7, 5.1, 5.4, 5.8], // Europe
		[0.9, 1.2, 1.5, 1.9, 2.3, 2.7, 3.1, 3.6, 4.0, 4.5, 4.9, 5.4], // Asia Pacific
	];

	const productPortfolioData = {
		labels: ['Product A', 'Product B', 'Product C', 'Product D', 'Product E', 'Product F'],
		datasets: [
			{ label: 'Units Sold (000s)', data: [120, 95, 87, 76, 64, 52] },
			{ label: 'Revenue (M)', data: [18.5, 16.2, 14.8, 12.3, 9.7, 7.8] }
		]
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
			{/* Header */}
			<div className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-6">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">
								AG Charts Enterprise Dashboard
							</h1>
							<p className="text-gray-600 mt-1">High-performance visualization with advanced interactions</p>
						</div>
						<div className="flex space-x-4">
							<a 
								href="/chartjs" 
								className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
							>
								View Chart.js Demo →
							</a>
							<a 
								href="/" 
								className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-medium"
							>
								Compare Both
							</a>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				
				{/* Key Benefits Banner */}
				<div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 mb-8">
					<h2 className="text-xl font-semibold text-emerald-900 mb-3">⚡ AG Charts Component Benefits</h2>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
						<div className="flex items-center space-x-2">
							<span className="w-2 h-2 bg-green-500 rounded-full"></span>
							<span className="text-emerald-800"><strong>High Performance:</strong> Canvas rendering with 60fps animations</span>
						</div>
						<div className="flex items-center space-x-2">
							<span className="w-2 h-2 bg-green-500 rounded-full"></span>
							<span className="text-emerald-800"><strong>TypeScript Ready:</strong> Built-in type safety and intellisense</span>
						</div>
						<div className="flex items-center space-x-2">
							<span className="w-2 h-2 bg-green-500 rounded-full"></span>
							<span className="text-emerald-800"><strong>Enterprise Scale:</strong> Handle massive datasets smoothly</span>
						</div>
					</div>
				</div>

				{/* Selected Data Display */}
				{selectedData.length > 0 && (
					<div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6 mb-8">
						<h3 className="font-semibold text-green-900 mb-3 flex items-center">
							<svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
								<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
							</svg>
							AG Charts Selection Active ({selectedData.length} data points)
						</h3>
						<div className="max-h-32 overflow-y-auto space-y-2">
							{selectedData.map((item, index) => (
								<div key={index} className="text-sm text-green-800 bg-white bg-opacity-50 rounded px-3 py-1">
									<strong>{item.seriesId}:</strong> {item.label} = {item.value}
								</div>
							))} 
						</div>
					</div>
				)}

				{/* Chart Examples with Code */}
				<div className="space-y-12">
					
					{/* Bar Chart Example */}
					<div className="bg-white rounded-xl shadow-lg border border-gray-200">
						<div className="grid grid-cols-1 lg:grid-cols-2">
							{/* Code Section */}
							<div className="p-8 bg-gray-50 border-r border-gray-200">
								<div className="flex items-center justify-between mb-6">
									<h3 className="text-xl font-semibold text-gray-900">High-Performance Bar Chart</h3>
									<span className="bg-emerald-100 text-emerald-800 text-xs font-medium px-2.5 py-0.5 rounded">Fast</span>
								</div>
								<div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
									<pre className="text-sm text-gray-300">
<code>{`// Same simple API as Chart.js
const revenueData = {
  labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
  datasets: [{
    label: 'Revenue (Millions)',
    data: [12.5, 18.2, 22.1, 28.7],
    backgroundColor: '#059669',
  }]
};

<AgChart
  chartType="bar"
  data={revenueData}
  xlabel="Quarter"
  ylabel="Revenue (Millions USD)"
  enableSelection={true}
  onSelectionChange={handleSelection}
  scaleSize="normal"
/>`}</code>
									</pre>
								</div>
								<div className="mt-4 p-4 bg-emerald-50 rounded-lg">
									<p className="text-sm text-emerald-800">
										<strong>Canvas Performance:</strong> AG Charts uses GPU acceleration for 50x faster rendering on large datasets.
									</p>
								</div>
							</div>
							
							{/* Chart Section */}
							<div className="p-8">
								<AgChart
									chartType="bar"
									data={salesPerformanceData}
									xlabel="Quarter"
									ylabel="Revenue (Millions USD)"
									enableSelection={true}
									onSelectionChange={handleSelectionChange}
									height={350}
									colors={['#059669']}
									scaleSize="normal"
								/>
							</div>
						</div>
					</div>

					{/* Line Chart Example */}
					<div className="bg-white rounded-xl shadow-lg border border-gray-200">
						<div className="grid grid-cols-1 lg:grid-cols-2">
							{/* Code Section */}
							<div className="p-8 bg-gray-50 border-r border-gray-200">
								<div className="flex items-center justify-between mb-6">
									<h3 className="text-xl font-semibold text-gray-900">Multi-Series Line Chart</h3>
									<span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Scalable</span>
								</div>
								<div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
									<pre className="text-sm text-gray-300">
<code>{`// Handle thousands of data points
const marketTrends = [
  [35, 32, 38, 42, 45, 41, 48, 52], // Our performance
  [28, 30, 27, 25, 23, 26, 22, 20], // Competitor A
  [20, 22, 21, 23, 24, 22, 21, 19], // Competitor B
];

<AgChart
  chartType="line"
  data={marketTrends}
  xlabel="Month"
  ylabel="Market Share (%)"
  enableSelection={true}
  colors={['#059669', '#DC2626', '#F59E0B']}
  scaleSize="small"    // Configurable scale density
/>`}</code>
									</pre>
								</div>
								<div className="mt-4 p-4 bg-emerald-50 rounded-lg">
									<p className="text-sm text-emerald-800">
										<strong>Enterprise Scale:</strong> Smooth 60fps animations even with 100k+ data points per series.
									</p>
								</div>
							</div>
							
							{/* Chart Section */}
							<div className="p-8">
								<AgChart
									chartType="line"
									data={marketShareData}
									xlabel="Month"
									ylabel="Market Share (%)"
									enableSelection={true}
									onSelectionChange={handleSelectionChange}
									height={350}
									colors={['#059669', '#DC2626', '#F59E0B']}
									scaleSize="small"
								/>
							</div>
						</div>
					</div>

					{/* Mixed Chart Example */}
					<div className="bg-white rounded-xl shadow-lg border border-gray-200">
						<div className="grid grid-cols-1 lg:grid-cols-2">
							{/* Code Section */}
							<div className="p-8 bg-gray-50 border-r border-gray-200">
								<div className="flex items-center justify-between mb-6">
									<h3 className="text-xl font-semibold text-gray-900">Mixed Chart Types</h3>
									<span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded">Advanced</span>
								</div>
								<div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
									<pre className="text-sm text-gray-300">
<code>{`// Combine different visualizations
const productData = {
  labels: ['Product A', 'B', 'C', 'D', 'E', 'F'],
  datasets: [
    { 
      label: 'Units Sold (000s)', 
      data: [120, 95, 87, 76, 64, 52] 
    },
    { 
      label: 'Revenue (M)', 
      data: [18.5, 16.2, 14.8, 12.3, 9.7, 7.8] 
    }
  ]
};

<AgChart
  chartType="bar"
  chartTypes={['bar', 'line']}  // Mix types per series
  data={productData}
  colors={['#7C3AED', '#EC4899']}
/>`}</code>
									</pre>
								</div>
								<div className="mt-4 p-4 bg-emerald-50 rounded-lg">
									<p className="text-sm text-emerald-800">
										<strong>Hybrid Visualization:</strong> Combine bars for volume with lines for trends in a single performant chart.
									</p>
								</div>
							</div>
							
							{/* Chart Section */}
							<div className="p-8">
								<AgChart
									chartType="bar"
									chartTypes={['bar', 'line']}
									data={productPortfolioData}
									xlabel="Products"
									ylabel="Performance Metrics"
									enableSelection={true}
									onSelectionChange={handleSelectionChange}
									height={350}
									colors={['#7C3AED', '#EC4899']}
									scaleSize="normal"
								/>
							</div>
						</div>
					</div>

					{/* Performance Demo */}
					<div className="bg-white rounded-xl shadow-lg border border-gray-200">
						<div className="grid grid-cols-1 lg:grid-cols-2">
							{/* Code Section */}
							<div className="p-8 bg-gray-50 border-r border-gray-200">
								<div className="flex items-center justify-between mb-6">
									<h3 className="text-xl font-semibold text-gray-900">TypeScript Integration</h3>
									<span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded">Type-Safe</span>
								</div>
								<div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
									<pre className="text-sm text-gray-300">
<code>{`// Full TypeScript support with intellisense
interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string;
  }[];
}

const segmentData: ChartData = {
  labels: ['Enterprise', 'SMB', 'Startups', 'Gov'],
  datasets: [{
    label: 'Customer Distribution',
    data: [45, 30, 15, 7],
  }]
};

<AgChart<ChartData>
  chartType="pie"
  data={segmentData}
  enableSelection={true}
/>`}</code>
									</pre>
								</div>
								<div className="mt-4 p-4 bg-emerald-50 rounded-lg">
									<p className="text-sm text-emerald-800">
										<strong>Developer Experience:</strong> Full type safety, autocomplete, and compile-time error checking.
									</p>
								</div>
							</div>
							
							{/* Chart Section */}
							<div className="p-8">
								<AgChart
									chartType="pie"
									data={customerSegmentData}
									enableSelection={true}
									onSelectionChange={handleSelectionChange}
									height={350}
								/>
							</div>
						</div>
					</div>
				</div>

				{/* Component Architecture Benefits */}
				<div className="mt-12 bg-white rounded-xl shadow-lg p-8 border border-gray-200">
					<h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">AG Charts Component Architecture</h3>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<div className="text-center">
							<div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
								</svg>
							</div>
							<h4 className="text-lg font-semibold text-gray-900 mb-2">High Performance</h4>
							<p className="text-gray-600">Canvas-based rendering with hardware acceleration. Handle 100k+ data points at 60fps.</p>
						</div>
						<div className="text-center">
							<div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
								</svg>
							</div>
							<h4 className="text-lg font-semibold text-gray-900 mb-2">TypeScript First</h4>
							<p className="text-gray-600">Built-in type definitions, autocomplete, and compile-time safety for enterprise development.</p>
						</div>
						<div className="text-center">
							<div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
								</svg>
							</div>
							<h4 className="text-lg font-semibold text-gray-900 mb-2">Configurable Scale</h4>
							<p className="text-gray-600">Fine-tune every aspect from scale density to legend positioning with simple props.</p>
						</div>
					</div>
				</div>

				{/* Call to Action */}
				<div className="mt-8 bg-gradient-to-r from-emerald-600 to-teal-800 rounded-xl shadow-lg p-8 text-white text-center">
					<h3 className="text-2xl font-semibold mb-4">Build High-Performance Dashboards</h3>
					<p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
						Copy the code examples above and start creating lightning-fast, interactive dashboards. 
						AG Charts delivers enterprise performance with the same simple component API.
					</p>
					<div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
						<a 
							href="/chartjs" 
							className="bg-white text-emerald-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
						>
							Compare with Chart.js →
						</a>
						<button className="bg-emerald-700 text-white px-8 py-3 rounded-lg hover:bg-emerald-800 transition-colors font-semibold">
							Get AG Charts Library
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}