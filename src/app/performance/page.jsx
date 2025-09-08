'use client';

import { useState, useEffect, useMemo } from 'react';
import Chart from '@/components/Chart';

export default function PerformanceTestPage() {
	const [loadingState, setLoadingState] = useState({});
	const [datasets, setDatasets] = useState({});
	const [selectedPoints, setSelectedPoints] = useState({});
	const [filters, setFilters] = useState({
		dateRange: { start: '2020-01-01', end: '2024-12-31' },
		valueRange: { min: 0, max: 1000 },
		categories: [],
		searchTerm: '',
		dataSize: 'large', // small, medium, large, massive, extreme
		showTopN: null, // null means show all
	});

	// Generate massive realistic datasets
	const generateMassiveDataset = (size, type) => {
		const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#14B8A6'];
		const categories = ['Technology', 'Healthcare', 'Finance', 'Education', 'Retail', 'Manufacturing', 'Energy', 'Transportation', 'Real Estate', 'Entertainment'];
		const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Africa'];
		const products = ['Product A', 'Product B', 'Product C', 'Product D', 'Product E', 'Product F', 'Product G', 'Product H'];
		
		// Generate dates spanning multiple years
		const generateDates = (count) => {
			const start = new Date('2020-01-01');
			const end = new Date('2024-12-31');
			const dates = [];
			for (let i = 0; i < count; i++) {
				const date = new Date(start.getTime() + (Math.random() * (end.getTime() - start.getTime())));
				dates.push(date.toISOString().split('T')[0]);
			}
			return dates.sort();
		};
		
		switch (type) {
			case 'sales':
				// Enterprise sales data with seasonal trends
				const salesData = Array.from({ length: size }, (_, i) => {
					const month = (i % 12) + 1;
					const seasonal = Math.sin((month - 1) * Math.PI / 6) * 20; // Seasonal variation
					const trend = i * 0.1; // Growth trend
					const random = (Math.random() - 0.5) * 50;
					return Math.max(10, Math.floor(100 + seasonal + trend + random));
				});
				
				return {
					labels: generateDates(size),
					datasets: [{
						label: 'Enterprise Sales ($M)',
						data: salesData,
						backgroundColor: colors[0],
						borderColor: colors[0],
						category: 'Sales',
						region: regions[Math.floor(Math.random() * regions.length)]
					}]
				};
			
			case 'multiRegion':
				// Multi-region performance data
				const numRegions = Math.min(6, Math.ceil(size / 500));
				return {
					labels: generateDates(size),
					datasets: Array.from({ length: numRegions }, (_, regionIndex) => ({
						label: regions[regionIndex],
						data: Array.from({ length: size }, (_, i) => {
							const base = 50 + regionIndex * 30;
							const growth = i * (0.05 + regionIndex * 0.02);
							const volatility = (Math.random() - 0.5) * 40;
							return Math.max(1, Math.floor(base + growth + volatility));
						}),
						borderColor: colors[regionIndex % colors.length],
						backgroundColor: colors[regionIndex % colors.length] + '20',
						fill: false,
						category: 'Performance',
						region: regions[regionIndex]
					}))
				};
			
			case 'scatter':
				// Customer segmentation data
				return {
					datasets: [{
						label: 'Customer Segments',
						data: Array.from({ length: size }, (_, i) => {
							const segment = Math.floor(i / (size / 4)); // 4 segments
							const baseX = 25 + segment * 25;
							const baseY = 25 + segment * 25;
							return {
								x: baseX + (Math.random() - 0.5) * 30,
								y: baseY + (Math.random() - 0.5) * 30,
								customer: `Customer ${i + 1}`,
								value: Math.floor(Math.random() * 10000) + 1000,
								category: categories[Math.floor(Math.random() * categories.length)]
							};
						}),
						backgroundColor: colors[4] + '60',
						borderColor: colors[4],
						pointRadius: 3,
						category: 'Analytics'
					}]
				};
			
			case 'categories':
				// Product category performance
				const numCategories = Math.min(categories.length, 15);
				return {
					labels: categories.slice(0, numCategories),
					datasets: [{
						label: 'Revenue by Category ($M)',
						data: Array.from({ length: numCategories }, (_, i) => {
							const base = 100 + Math.random() * 500;
							const categoryMultiplier = i < 3 ? 1.5 : i < 7 ? 1.0 : 0.7; // Top categories perform better
							return Math.floor(base * categoryMultiplier);
						}),
						backgroundColor: colors.slice(0, numCategories),
						category: 'Revenue'
					}]
				};
			
			case 'timeSeries':
				// High-frequency time series data
				const timeSeriesLabels = Array.from({ length: size }, (_, i) => {
					const date = new Date('2024-01-01');
					date.setHours(date.getHours() + i);
					return date.toISOString().split('T')[0] + ' ' + date.toTimeString().split(' ')[0].substring(0, 5);
				});
				
				return {
					labels: timeSeriesLabels,
					datasets: [{
						label: 'Server Metrics',
						data: Array.from({ length: size }, (_, i) => {
							const trend = Math.sin(i * 0.1) * 20; // Daily pattern
							const spike = Math.random() < 0.02 ? Math.random() * 200 : 0; // 2% chance of spike
							const noise = (Math.random() - 0.5) * 10;
							return Math.max(0, Math.floor(50 + trend + spike + noise));
						}),
						borderColor: colors[2],
						backgroundColor: colors[2] + '10',
						fill: true,
						pointRadius: 0,
						category: 'Monitoring'
					}]
				};
			
			case 'gantt':
				// Complex project timeline
				const projects = [
					'Market Research', 'Competitive Analysis', 'Product Design', 'Prototype Development',
					'User Testing', 'Frontend Development', 'Backend Development', 'Database Design',
					'API Development', 'Security Implementation', 'Performance Optimization', 'Testing Phase',
					'Bug Fixes', 'Documentation', 'Deployment Prep', 'Production Release',
					'Monitoring Setup', 'Performance Tuning', 'User Training', 'Maintenance Planning',
					'Feature Enhancement', 'Mobile App Dev', 'Integration Testing', 'Load Testing'
				];
				
				return {
					labels: projects.slice(0, Math.min(size, projects.length)),
					datasets: [{
						label: 'Project Timeline',
						data: Array.from({ length: Math.min(size, projects.length) }, (_, i) => {
							// More realistic project durations
							const complexity = Math.floor(i / 4) + 1;
							const baseDuration = 5 + complexity * 7;
							const variation = Math.floor(Math.random() * 10) - 5;
							return Math.max(3, baseDuration + variation);
						}),
						backgroundColor: Array.from({ length: Math.min(size, projects.length) }, (_, i) => colors[i % colors.length]),
						borderRadius: 4,
						category: 'Project Management'
					}]
				};
			
			default:
				return {
					labels: Array.from({ length: size }, (_, i) => `Item ${i + 1}`),
					datasets: [{
						label: 'Dataset',
						data: Array.from({ length: size }, () => Math.floor(Math.random() * 100)),
						backgroundColor: colors[0],
					}]
				};
		}
	};

	// Apply filters to dataset
	const applyFilters = (data, chartType) => {
		if (!data || !data.labels || !data.datasets) return data;
		
		let filteredData = { ...data };
		
		// Date range filter
		if (chartType !== 'categories' && chartType !== 'gantt') {
			const startDate = new Date(filters.dateRange.start);
			const endDate = new Date(filters.dateRange.end);
			
			const filteredIndices = data.labels
				.map((label, index) => {
					const labelDate = new Date(label);
					return labelDate >= startDate && labelDate <= endDate ? index : -1;
				})
				.filter(index => index !== -1);
			
			if (filteredIndices.length > 0) {
				filteredData.labels = filteredIndices.map(i => data.labels[i]);
				filteredData.datasets = data.datasets.map(dataset => ({
					...dataset,
					data: filteredIndices.map(i => dataset.data[i])
				}));
			}
		}
		
		// Value range filter
		if (filters.valueRange.min > 0 || filters.valueRange.max < 1000) {
			filteredData.datasets = filteredData.datasets.map(dataset => {
				const validIndices = dataset.data
					.map((value, index) => {
						const val = typeof value === 'object' ? (value.y || value.x || 0) : value;
						return val >= filters.valueRange.min && val <= filters.valueRange.max ? index : -1;
					})
					.filter(index => index !== -1);
				
				return {
					...dataset,
					data: validIndices.map(i => dataset.data[i])
				};
			});
			
			if (chartType !== 'scatter' && filteredData.labels) {
				const validIndices = filteredData.datasets[0]?.data?.length > 0 
					? filteredData.datasets[0].data.map((_, i) => i) 
					: [];
				filteredData.labels = validIndices.map(i => filteredData.labels[i]);
			}
		}
		
		// Search term filter
		if (filters.searchTerm) {
			if (filteredData.labels) {
				const searchIndices = filteredData.labels
					.map((label, index) => 
						label.toLowerCase().includes(filters.searchTerm.toLowerCase()) ? index : -1
					)
					.filter(index => index !== -1);
				
				filteredData.labels = searchIndices.map(i => filteredData.labels[i]);
				filteredData.datasets = filteredData.datasets.map(dataset => ({
					...dataset,
					data: searchIndices.map(i => dataset.data[i])
				}));
			}
		}
		
		// Top N filter
		if (filters.showTopN && chartType === 'categories') {
			const sortedIndices = data.datasets[0].data
				.map((value, index) => ({ value, index }))
				.sort((a, b) => b.value - a.value)
				.slice(0, filters.showTopN)
				.map(item => item.index);
			
			filteredData.labels = sortedIndices.map(i => data.labels[i]);
			filteredData.datasets = data.datasets.map(dataset => ({
				...dataset,
				data: sortedIndices.map(i => dataset.data[i]),
				backgroundColor: Array.isArray(dataset.backgroundColor) 
					? sortedIndices.map(i => dataset.backgroundColor[i])
					: dataset.backgroundColor
			}));
		}
		
		return filteredData;
	};

	// Get data size multiplier
	const getSizeMultiplier = (baseSize) => {
		const multipliers = {
			small: 0.1,
			medium: 0.5,
			large: 1,
			massive: 5,
			extreme: 20
		};
		return Math.floor(baseSize * multipliers[filters.dataSize]);
	};

	// Simulate API call with delay
	const loadDataset = async (chartType, baseSize) => {
		const size = getSizeMultiplier(baseSize);
		const loadingKey = `${chartType}_${size}`;
		setLoadingState(prev => ({ ...prev, [loadingKey]: true }));
		
		// Longer delay for massive datasets
		const delay = size > 1000 ? 1000 + Math.random() * 2000 : 500 + Math.random() * 1000;
		await new Promise(resolve => setTimeout(resolve, delay));
		
		const data = generateMassiveDataset(size, chartType);
		setDatasets(prev => ({ ...prev, [loadingKey]: data }));
		setLoadingState(prev => ({ ...prev, [loadingKey]: false }));
	};

	// Selection handlers
	const createSelectionHandler = (chartKey) => (selectedData) => {
		setSelectedPoints(prev => ({ 
			...prev, 
			[chartKey]: selectedData.map(d => `${d.datasetIndex}-${d.pointIndex}`) 
		}));
	};

	const createClearHandler = (chartKey) => () => {
		setSelectedPoints(prev => ({ ...prev, [chartKey]: [] }));
	};

	// Enhanced chart configurations
	const chartConfigs = [
		{
			key: 'sales_massive',
			title: 'Enterprise Sales Data',
			type: 'bar',
			baseSize: 1000,
			dataType: 'sales',
			description: 'Daily sales performance with seasonal trends'
		},
		{
			key: 'regions_massive',
			title: 'Multi-Region Performance',
			type: 'line',
			baseSize: 2000,
			dataType: 'multiRegion',
			description: 'Regional performance across 6 markets'
		},
		{
			key: 'timeseries_massive',
			title: 'High-Frequency Time Series',
			type: 'line',
			baseSize: 5000,
			dataType: 'timeSeries',
			description: 'Hourly server metrics with real-time patterns'
		},
		{
			key: 'scatter_massive',
			title: 'Customer Segmentation Analysis',
			type: 'scatter',
			baseSize: 10000,
			dataType: 'scatter',
			description: 'Customer data points with segmentation'
		},
		{
			key: 'categories_large',
			title: 'Product Category Performance',
			type: 'pie',
			baseSize: 15,
			dataType: 'categories',
			description: 'Revenue breakdown by product category'
		},
		{
			key: 'gantt_complex',
			title: 'Complex Project Timeline',
			type: 'bar',
			baseSize: 24,
			dataType: 'gantt',
			description: 'Multi-phase project with dependencies'
		}
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
			{/* Header */}
			<div className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-6">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">
								Performance Testing
							</h1>
						</div>
						<div className="flex space-x-4">
							<button
								onClick={() => window.location.href = '/chartjs'}
								className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
							>
								Back to Demo
							</button>
							<button
								onClick={() => {
									chartConfigs.forEach(config => {
										loadDataset(config.dataType, config.baseSize);
									});
								}}
								className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
							>
								Stress Test All
							</button>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Filters Panel */}
				<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
					<h3 className="text-xl font-semibold text-gray-900 mb-4">Advanced Filters</h3>
					
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{/* Data Size Selector */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Dataset Size</label>
							<select
								value={filters.dataSize}
								onChange={(e) => setFilters(prev => ({ ...prev, dataSize: e.target.value }))}
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
							>
								<option value="small">Small (10% of base)</option>
								<option value="medium">Medium (50% of base)</option>
								<option value="large">Large (100% of base)</option>
								<option value="massive">Massive (5x base)</option>
								<option value="extreme">Extreme (20x base)</option>
							</select>
						</div>

						{/* Date Range */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
							<div className="space-y-2">
								<input
									type="date"
									value={filters.dateRange.start}
									onChange={(e) => setFilters(prev => ({ 
										...prev, 
										dateRange: { ...prev.dateRange, start: e.target.value }
									}))}
									className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
								/>
								<input
									type="date"
									value={filters.dateRange.end}
									onChange={(e) => setFilters(prev => ({ 
										...prev, 
										dateRange: { ...prev.dateRange, end: e.target.value }
									}))}
									className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
								/>
							</div>
						</div>

						{/* Value Range */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Value Range</label>
							<div className="space-y-2">
								<input
									type="number"
									placeholder="Min"
									value={filters.valueRange.min}
									onChange={(e) => setFilters(prev => ({ 
										...prev, 
										valueRange: { ...prev.valueRange, min: parseInt(e.target.value) || 0 }
									}))}
									className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
								/>
								<input
									type="number"
									placeholder="Max"
									value={filters.valueRange.max}
									onChange={(e) => setFilters(prev => ({ 
										...prev, 
										valueRange: { ...prev.valueRange, max: parseInt(e.target.value) || 1000 }
									}))}
									className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
								/>
							</div>
						</div>

						{/* Search & Top N */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Search & Limit</label>
							<div className="space-y-2">
								<input
									type="text"
									placeholder="Search labels..."
									value={filters.searchTerm}
									onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
									className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
								/>
								<input
									type="number"
									placeholder="Show top N"
									value={filters.showTopN || ''}
									onChange={(e) => setFilters(prev => ({ 
										...prev, 
										showTopN: e.target.value ? parseInt(e.target.value) : null 
									}))}
									className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
								/>
							</div>
						</div>
					</div>

					{/* Filter Summary */}
					<div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-700">
						<strong>Active Filters:</strong> {filters.dataSize} datasets, 
						dates: {filters.dateRange.start} to {filters.dateRange.end}, 
						values: {filters.valueRange.min}-{filters.valueRange.max}
						{filters.searchTerm && `, search: "${filters.searchTerm}"`}
						{filters.showTopN && `, top ${filters.showTopN}`}
					</div>
				</div>

				{/* Performance Stats */}
				<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
					<h3 className="text-xl font-semibold text-gray-900 mb-4">Real-time Performance Metrics</h3>
					<div className="grid grid-cols-2 md:grid-cols-6 gap-4">
						<div className="text-center">
							<div className="text-2xl font-bold text-blue-600">
								{Object.keys(datasets).length}
							</div>
							<div className="text-sm text-gray-600">Charts Loaded</div>
						</div>
						<div className="text-center">
							<div className="text-2xl font-bold text-green-600">
								{Object.values(datasets).reduce((total, data) => {
									if (data.datasets) {
										return total + data.datasets.reduce((sum, ds) => sum + (ds.data?.length || 0), 0);
									}
									return total;
								}, 0).toLocaleString()}
							</div>
							<div className="text-sm text-gray-600">Total Data Points</div>
						</div>
						<div className="text-center">
							<div className="text-2xl font-bold text-purple-600">
								{Object.values(selectedPoints).reduce((total, points) => total + (points?.length || 0), 0)}
							</div>
							<div className="text-sm text-gray-600">Selected Points</div>
						</div>
						<div className="text-center">
							<div className="text-2xl font-bold text-orange-600">
								{Object.values(loadingState).filter(Boolean).length}
							</div>
							<div className="text-sm text-gray-600">Loading</div>
						</div>
						<div className="text-center">
							<div className="text-2xl font-bold text-red-600">
								{Math.max(...Object.values(datasets).map(data => 
									data.datasets ? data.datasets.reduce((sum, ds) => sum + (ds.data?.length || 0), 0) : 0
								), 0).toLocaleString()}
							</div>
							<div className="text-sm text-gray-600">Largest Chart</div>
						</div>
						<div className="text-center">
							<div className="text-2xl font-bold text-teal-600">
								{filters.dataSize.toUpperCase()}
							</div>
							<div className="text-sm text-gray-600">Current Size</div>
						</div>
					</div>
				</div>

				{/* Chart Grid */}
				<div className="space-y-8">
					{chartConfigs.map((config, index) => {
						const size = getSizeMultiplier(config.baseSize);
						const loadingKey = `${config.dataType}_${size}`;
						const rawData = datasets[loadingKey];
						const data = rawData ? applyFilters(rawData, config.dataType) : null;
						const isLoading = loadingState[loadingKey];
						const hasData = !!data;
						const selectedPointsForChart = selectedPoints[config.key] || [];

						const filteredDataPoints = data?.datasets?.reduce((sum, ds) => sum + (ds.data?.length || 0), 0) || 0;
						const originalDataPoints = rawData?.datasets?.reduce((sum, ds) => sum + (ds.data?.length || 0), 0) || 0;

						return (
							<div key={config.key} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
								<div className="flex justify-between items-start mb-4">
									<div>
										<h3 className="text-xl font-semibold text-gray-900">
											{index + 1}. {config.title}
										</h3>
										<p className="text-sm text-gray-600 mt-1">{config.description}</p>
										{hasData && (
											<p className="text-xs text-blue-600 mt-1">
												Showing {filteredDataPoints.toLocaleString()} of {originalDataPoints.toLocaleString()} points
												{filteredDataPoints !== originalDataPoints && ' (filtered)'}
											</p>
										)}
									</div>
									<div className="flex space-x-2">
										{selectedPointsForChart.length > 0 && (
											<button
												onClick={createClearHandler(config.key)}
												className="px-3 py-1 text-sm bg-red-100 hover:bg-red-200 text-red-800 rounded"
											>
												Clear Selection ({selectedPointsForChart.length})
											</button>
										)}
										<button
											onClick={() => loadDataset(config.dataType, config.baseSize)}
											disabled={isLoading}
											className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg text-sm transition-colors"
										>
											{isLoading ? '⏳ Loading...' : hasData ? '🔄 Reload' : '📥 Load'}
										</button>
									</div>
								</div>

								<div style={{ height: '400px' }}>
									{isLoading && (
										<div className="flex items-center justify-center h-full">
											<div className="text-center">
												<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
												<p className="text-gray-600">Loading {size.toLocaleString()} data points...</p>
												<p className="text-sm text-gray-500 mt-2">Size: {filters.dataSize}</p>
											</div>
										</div>
									)}

									{!isLoading && !hasData && (
										<div className="flex items-center justify-center h-full">
											<div className="text-center text-gray-500">
												<div className="text-4xl mb-2">📊</div>
												<p>Click "Load" to fetch {size.toLocaleString()} data points</p>
												<p className="text-sm mt-1">Current mode: {filters.dataSize}</p>
											</div>
										</div>
									)}

									{!isLoading && hasData && (
										<Chart
											chartType={config.type}
											data={data}
											title={config.dataType === 'gantt' ? 'Gantt Chart Timeline' : undefined}
											xlabel={config.type === 'scatter' ? 'Customer Value' : 'Timeline'}
											ylabel={config.type === 'scatter' ? 'Engagement Score' : 'Performance Metrics'}
											enableSelection={true}
											selectedPoints={selectedPointsForChart}
											onSelectionChange={createSelectionHandler(config.key)}
											onClearSelection={createClearHandler(config.key)}
											selectionColor="#DC2626"
											height={400}
											enableHoverStyles={true}
											showPieLabels={config.type === 'pie'}
											showPiePercentages={config.type === 'pie'}
										/>
									)}
								</div>

								{hasData && !isLoading && (
									<div className="mt-4 text-sm text-gray-600 bg-gray-50 p-3 rounded">
										<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
											<div><strong>Data Points:</strong> {filteredDataPoints.toLocaleString()}</div>
											<div><strong>Datasets:</strong> {data.datasets?.length}</div>
											<div><strong>Selected:</strong> {selectedPointsForChart.length}</div>
											<div><strong>Type:</strong> {config.type.toUpperCase()}</div>
										</div>
									</div>
								)}
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
}