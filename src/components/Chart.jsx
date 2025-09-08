'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import
	{
		Chart as ChartJS,
		CategoryScale,
		LinearScale,
		PointElement,
		LineElement,
		BarElement,
		Title,
		Tooltip,
		Legend,
		ArcElement,
	} from 'chart.js';
import { Chart as ReactChart } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';

ChartJS.register(
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	BarElement,
	Title,
	Tooltip,
	Legend,
	ArcElement,
	ChartDataLabels
);

const defaultColors = [
	'#3B82F6', // Blue
	'#EF4444', // Red
	'#10B981', // Green
	'#F59E0B', // Amber
	'#8B5CF6', // Purple
	'#EC4899', // Pink
	'#06B6D4', // Cyan
	'#84CC16', // Lime
];

export function Chart({
	chartType = 'line',
	chartTypes, // Array of chart types for mixed charts e.g., ['bar', 'scatter']
	data = [],
	xlabel = '',
	ylabel = '',
	colors = defaultColors,
	borderColors,
	borderWidth = 2,
	enableSelection = false,
	selectedPoints = [], // External selection state
	onSelectionChange, // Function called when selection changes
	onClearSelection, // Function to clear selection
	title = '',
	height = 400,
	width = '100%',
	selectionColor = '#FF0000', // Default red color for selected points
	customTooltip = null, // Custom tooltip function
	showPieLabels = true, // Show labels on pie charts
	showPiePercentages = true, // Show percentages on pie charts
	tooltipData = null, // Additional data for tooltips (e.g., pricing, descriptions)
	enableHoverStyles = false, // Enable hover effects on chart elements
	hoverBackgroundColor = null, // Custom hover background color
	hoverBorderColor = null, // Custom hover border color
	hoverBorderWidth = null, // Custom hover border width
})
{
	const chartRef = useRef(null);
	// Remove internal selected points state - now handled externally
	const [isDragging, setIsDragging] = useState(false);
	const [dragStart, setDragStart] = useState(null);
	const [dragEnd, setDragEnd] = useState(null);

	// Format data for Chart.js
	const formatChartData = useCallback(() =>
	{
		if (!data || data.length === 0)
		{
			return { labels: [], datasets: [] };
		}

		// Handle array of arrays (multiple datasets)
		if (Array.isArray(data) && Array.isArray(data[0]))
		{
			// For mixed chart types, use chartTypes array
			if (chartTypes && Array.isArray(chartTypes))
			{
				const maxLength = Math.max(...data.map(arr => arr.length));
				const labels = Array.from({ length: maxLength }, (_, index) => `Item ${index + 1}`);
				
				const result = {
					labels: labels,
					datasets: data.map((dataArray, datasetIndex) => {
						const currentChartType = chartTypes[datasetIndex % chartTypes.length];
						const datasetBorderColor = borderColors 
							? (Array.isArray(borderColors) ? borderColors[datasetIndex % borderColors.length] : borderColors)
							: colors[datasetIndex % colors.length];

						// Base dataset configuration
						const baseDataset = {
							label: `Dataset ${datasetIndex + 1}`,
							borderColor: datasetBorderColor,
							borderWidth: borderWidth,
							// Add hover styles if enabled
							...(enableHoverStyles ? {
								hoverBackgroundColor: hoverBackgroundColor || colors[datasetIndex % colors.length] + 'CC',
								hoverBorderColor: hoverBorderColor || datasetBorderColor,
								hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
							} : {})
						};

						// Configure based on chart type
						if (currentChartType === 'scatter') {
							// Convert to scatter data format
							const scatterData = dataArray.map((value, index) => ({
								x: index + 1,
								y: value
							}));

							return {
								...baseDataset,
								type: 'scatter',
								data: scatterData,
								backgroundColor: dataArray.map((_, i) =>
									selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : colors[datasetIndex % colors.length] + '80'
								),
								borderColor: dataArray.map((_, i) =>
									selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : datasetBorderColor
								),
								pointRadius: dataArray.map((_, i) =>
									selectedPoints.includes(`${datasetIndex}-${i}`) ? 8 : 5
								),
							};
						} else {
							// Bar, line, etc.
							const dataset = {
								...baseDataset,
								type: currentChartType,
								data: dataArray,
							};

							// Configure based on chart type
							if (currentChartType === 'bar') {
								// For bar charts, set backgroundColor as array for individual bar selection
								dataset.backgroundColor = dataArray.map((_, i) =>
									selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : colors[datasetIndex % colors.length]
								);
								dataset.borderColor = dataArray.map((_, i) =>
									selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : datasetBorderColor
								);
							} else {
								// For line/scatter charts, set point styles
								dataset.backgroundColor = colors[datasetIndex % colors.length] + '20';
								dataset.fill = false;
								dataset.pointBackgroundColor = dataArray.map((_, i) =>
									selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : colors[datasetIndex % colors.length]
								);
								dataset.pointBorderColor = dataArray.map((_, i) =>
									selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : datasetBorderColor
								);
								dataset.pointRadius = dataArray.map((_, i) =>
									selectedPoints.includes(`${datasetIndex}-${i}`) ? 8 : 4
								);
							}

							return dataset;
						}
					})
				};
				
				return result;
			}
			else if (chartType === 'scatter')
			{
				// For scatter charts with multiple datasets
				return {
					datasets: data.map((dataArray, datasetIndex) => {
						const scatterData = dataArray.map((value, index) => ({
							x: index + 1,
							y: value
						}));
						
						const datasetBorderColor = borderColors 
							? (Array.isArray(borderColors) ? borderColors[datasetIndex % borderColors.length] : borderColors)
							: colors[datasetIndex % colors.length];

						return {
							label: `Dataset ${datasetIndex + 1}`,
							data: scatterData,
							backgroundColor: dataArray.map((_, i) =>
								selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : colors[datasetIndex % colors.length] + '80'
							),
							borderColor: dataArray.map((_, i) =>
								selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : datasetBorderColor
							),
							pointRadius: dataArray.map((_, i) =>
								selectedPoints.includes(`${datasetIndex}-${i}`) ? 8 : 5
							),
							borderWidth: borderWidth,
						};
					})
				};
			}
			else
			{
				// For line charts with multiple datasets
				const maxLength = Math.max(...data.map(arr => arr.length));
				const labels = Array.from({ length: maxLength }, (_, index) => `Item ${index + 1}`);
				
				return {
					labels: labels,
					datasets: data.map((dataArray, datasetIndex) => {
						const datasetBorderColor = borderColors 
							? (Array.isArray(borderColors) ? borderColors[datasetIndex % borderColors.length] : borderColors)
							: colors[datasetIndex % colors.length];

						return {
							label: `Dataset ${datasetIndex + 1}`,
							data: dataArray,
							backgroundColor: colors[datasetIndex % colors.length] + '80',
							borderColor: datasetBorderColor,
							borderWidth: borderWidth,
							pointBackgroundColor: dataArray.map((_, i) =>
								selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : colors[datasetIndex % colors.length]
							),
							pointBorderColor: dataArray.map((_, i) =>
								selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : datasetBorderColor
							),
							pointRadius: dataArray.map((_, i) =>
								selectedPoints.includes(`${datasetIndex}-${i}`) ? 8 : 4
							),
						};
					})
				};
			}
		}

		// Handle simple array of numbers
		if (Array.isArray(data) && typeof data[0] === 'number')
		{
			// For scatter charts, convert numbers to {x, y} format
			if (chartType === 'scatter')
			{
				const scatterData = data.map((value, index) => ({
					x: index + 1,
					y: value
				}));


				const singleBorderColor = borderColors 
					? (Array.isArray(borderColors) ? borderColors[0] : borderColors)
					: colors[0];

				return {
					datasets: [{
						label: title || 'Dataset 1',
						data: scatterData,
						backgroundColor: data.map((_, i) =>
							selectedPoints.includes(`0-${i}`) ? selectionColor : colors[0] + '80'
						),
						borderColor: data.map((_, i) =>
							selectedPoints.includes(`0-${i}`) ? selectionColor : singleBorderColor
						),
						pointRadius: data.map((_, i) =>
							selectedPoints.includes(`0-${i}`) ? 8 : 5
						),
						borderWidth: borderWidth,
						// Add hover styles if enabled
						...(enableHoverStyles ? {
							hoverBackgroundColor: hoverBackgroundColor || colors[0] + 'CC',
							hoverBorderColor: hoverBorderColor || singleBorderColor,
							hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
							pointHoverRadius: 8,
						} : {})
					}]
				};
			}

			// For other chart types (line, bar, etc.)
			const singleBorderColor = borderColors 
				? (Array.isArray(borderColors) ? borderColors[0] : borderColors)
				: colors[0];

			return {
				labels: data.map((_, index) => `Item ${index + 1}`),
				datasets: [{
					label: title || 'Dataset 1',
					data: data,
					backgroundColor: chartType === 'pie' || chartType === 'doughnut'
						? data.map((_, i) => 
							selectedPoints.includes(`0-${i}`) ? selectionColor : colors[i % colors.length]
						)
						: colors[0] + '80',
					// Add pie chart slice cutout effect for selected items
					...(chartType === 'pie' || chartType === 'doughnut' ? {
						offset: data.map((_, i) => 
							selectedPoints.includes(`0-${i}`) ? 10 : 0
						)
					} : {}),
					borderColor: singleBorderColor,
					borderWidth: borderWidth,
					pointBackgroundColor: data.map((_, i) =>
						selectedPoints.includes(`0-${i}`) ? selectionColor : colors[0]
					),
					pointBorderColor: data.map((_, i) =>
						selectedPoints.includes(`0-${i}`) ? selectionColor : singleBorderColor
					),
					pointRadius: data.map((_, i) =>
						selectedPoints.includes(`0-${i}`) ? 8 : 4
					),
					// Add hover styles if enabled
					...(enableHoverStyles ? {
						hoverBackgroundColor: hoverBackgroundColor || (chartType === 'pie' || chartType === 'doughnut' 
							? colors.map(color => color + 'CC') 
							: colors[0] + 'CC'),
						hoverBorderColor: hoverBorderColor || singleBorderColor,
						hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
						pointHoverRadius: 6,
					} : {})
				}]
			};
		}

		// Handle object with labels and datasets
		if (data.labels && data.datasets)
		{
			return {
				labels: data.labels,
				datasets: data.datasets.map((dataset, index) => {
					const datasetBorderColor = dataset.borderColor || 
						(borderColors 
							? (Array.isArray(borderColors) ? borderColors[index % borderColors.length] : borderColors)
							: colors[index % colors.length]);

					return {
						...dataset,
						backgroundColor: (chartType === 'pie' || chartType === 'doughnut')
							? dataset.data?.map((_, i) => 
								selectedPoints.includes(`${index}-${i}`) ? selectionColor : 
								(Array.isArray(dataset.backgroundColor) ? dataset.backgroundColor[i] : colors[i % colors.length])
							) || colors.slice(0, dataset.data.length)
							: (chartType === 'bar' || chartTypes?.[index] === 'bar')
								? dataset.data?.map((_, i) =>
									selectedPoints.includes(`${index}-${i}`) ? selectionColor : (dataset.backgroundColor || colors[index % colors.length])
								)
								: dataset.backgroundColor || colors[index % colors.length] + '80',
						// Add pie chart slice cutout effect for selected items
						...(chartType === 'pie' || chartType === 'doughnut' ? {
							offset: dataset.data?.map((_, i) => 
								selectedPoints.includes(`${index}-${i}`) ? 10 : 0
							) || []
						} : {}),
						borderColor: (chartType === 'bar' || chartTypes?.[index] === 'bar')
							? dataset.data?.map((_, i) =>
								selectedPoints.includes(`${index}-${i}`) ? selectionColor : datasetBorderColor
							)
							: datasetBorderColor,
						borderWidth: dataset.borderWidth || borderWidth,
						pointBackgroundColor: dataset.data?.map((_, i) =>
							selectedPoints.includes(`${index}-${i}`) ? selectionColor : colors[index % colors.length]
						),
						pointBorderColor: dataset.data?.map((_, i) =>
							selectedPoints.includes(`${index}-${i}`) ? selectionColor : datasetBorderColor
						),
						pointRadius: dataset.data?.map((_, i) =>
							selectedPoints.includes(`${index}-${i}`) ? 8 : 4
						),
					};
				})
			};
		}

		return { labels: [], datasets: [] };
	}, [data, colors, borderColors, borderWidth, chartType, chartTypes, title, selectedPoints]);

	// Chart options
	const chartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			title: {
				display: !!title,
				text: title,
				font: { size: 16, weight: 'bold' }
			},
			legend: {
				display: true,
				position: 'top',
			},
			tooltip: {
				enabled: (chartType === 'pie' || chartType === 'doughnut'),
				callbacks: (chartType === 'pie' || chartType === 'doughnut') ? {
					label: (context) => {
						const dataset = context.dataset;
						const total = dataset.data.reduce((sum, value) => sum + value, 0);
						const percentage = ((context.parsed / total) * 100).toFixed(1);
						const label = context.label || '';
						return `${label}: ${context.parsed} (${percentage}%)`;
					}
				} : undefined
			},
			// Show data labels only for pie and donut charts with percentages
			datalabels: (chartType === 'pie' || chartType === 'doughnut') ? {
				display: showPieLabels,
				color: 'white',
				font: {
					weight: 'bold',
					size: 12
				},
				formatter: (value, context) => {
					if (showPiePercentages) {
						const dataset = context.dataset;
						const total = dataset.data.reduce((sum, val) => sum + val, 0);
						const percentage = ((value / total) * 100).toFixed(1);
						return `${percentage}%`;
					}
					return context.chart.data.labels[context.dataIndex] || '';
				}
			} : {
				display: false
			}
		},
		scales: chartType === 'pie' || chartType === 'doughnut' ? {} : {
			x: {
				type: chartType === 'scatter' ? 'linear' : 'category',
				display: true,
				title: {
					display: !!xlabel,
					text: xlabel,
					font: { weight: 'bold' }
				},
				beginAtZero: chartType === 'scatter',
				stacked: title?.includes('Gantt') || title?.includes('Timeline') // Enable stacking for Gantt charts
			},
			y: {
				type: 'linear',
				display: true,
				title: {
					display: !!ylabel,
					text: ylabel,
					font: { weight: 'bold' }
				},
				beginAtZero: true,
				stacked: title?.includes('Gantt') || title?.includes('Timeline') // Enable stacking for Gantt charts
			}
		},
		// Add horizontal orientation for Gantt charts
		indexAxis: title?.includes('Gantt') || title?.includes('Timeline') ? 'y' : 'x',
		onClick: enableSelection && !isDragging ? handleChartClick : undefined,
	};

	// Handle chart clicks for selection
	function handleChartClick(_, elements)
	{
		if (!elements.length || isDragging) return;

		const element = elements[0];
		const datasetIndex = element.datasetIndex;
		const index = element.index;
		const pointId = `${datasetIndex}-${index}`;

		const newSelectedPoints = selectedPoints.includes(pointId)
			? selectedPoints.filter(id => id !== pointId)
			: [...selectedPoints, pointId];

		if (onSelectionChange) {
			updateSelectionCallback(newSelectedPoints);
		}
	}

	// Update selection callback
	const updateSelectionCallback = useCallback((newSelectedPoints) =>
	{
		if (onSelectionChange)
		{
			const chartData = formatChartData();
			const selectedData = newSelectedPoints.map(id =>
			{
				const [dsIndex, pointIndex] = id.split('-').map(Number);
				const dataset = chartData.datasets[dsIndex];

				if (!dataset || !dataset.data || dataset.data[pointIndex] === undefined)
				{
					return null;
				}

				return {
					datasetIndex: dsIndex,
					pointIndex: pointIndex,
					value: dataset.data[pointIndex],
					label: chartData.labels ? chartData.labels[pointIndex] : `Point ${pointIndex + 1}`,
					datasetLabel: dataset.label || 'Dataset'
				};
			}).filter(Boolean); // Remove null entries

			onSelectionChange(selectedData);
		}
	}, [onSelectionChange, formatChartData]);

	// Handle mouse down for drag selection
	const handleMouseDown = useCallback((event) =>
	{
		if (!enableSelection || !chartRef.current) return;

		// Only handle left mouse button
		if (event.button !== 0) return;

		const rect = chartRef.current.canvas.getBoundingClientRect();
		const x = event.clientX - rect.left;
		const y = event.clientY - rect.top;

		setDragStart({ x, y });
		setDragEnd({ x, y });
		setIsDragging(false);

		event.preventDefault();
	}, [enableSelection]);

	// Handle drag selection with mouse events
	useEffect(() =>
	{
		if (!enableSelection || !dragStart) return;

		const handleMouseMove = (event) =>
		{
			if (!chartRef.current || !dragStart) return;

			const rect = chartRef.current.canvas.getBoundingClientRect();
			let x = event.clientX - rect.left;
			let y = event.clientY - rect.top;

			// Constrain dragging to chart boundaries
			x = Math.max(0, Math.min(x, rect.width));
			y = Math.max(0, Math.min(y, rect.height));

			// Start dragging if moved more than 5px
			const distance = Math.abs(x - dragStart.x) + Math.abs(y - dragStart.y);
			if (distance > 5)
			{
				setIsDragging(true);
			}

			setDragEnd({ x, y });
		};

		const handleMouseUp = (event) =>
		{
			if (!isDragging || !dragStart || !dragEnd || !chartRef.current)
			{
				setDragStart(null);
				setDragEnd(null);
				setIsDragging(false);
				return;
			}

			// Calculate selection rectangle
			const selectionRect = {
				left: Math.min(dragStart.x, dragEnd.x),
				right: Math.max(dragStart.x, dragEnd.x),
				top: Math.min(dragStart.y, dragEnd.y),
				bottom: Math.max(dragStart.y, dragEnd.y)
			};

			const chart = chartRef.current;
			const chartData = formatChartData();
			const newSelectedPointIds = [];

			// Check each point to see if it's within the selection rectangle
			chartData.datasets.forEach((dataset, datasetIndex) =>
			{
				dataset.data.forEach((_, index) =>
				{
					try
					{
						// Get pixel position of the data point
						const meta = chart.getDatasetMeta(datasetIndex);
						if (meta && meta.data && meta.data[index])
						{
							const element = meta.data[index];
							const pointX = element.x;
							const pointY = element.y;

							// Check if point is within selection rectangle
							if (pointX >= selectionRect.left &&
								pointX <= selectionRect.right &&
								pointY >= selectionRect.top &&
								pointY <= selectionRect.bottom)
							{
								const pointId = `${datasetIndex}-${index}`;
								newSelectedPointIds.push(pointId);
							}
						}
					} catch (error)
					{
						console.warn('Point selection error:', error);
					}
				});
			});

			// Update selection (add to existing if Ctrl/Cmd is pressed)
			const isAdditive = event.ctrlKey || event.metaKey;
			const finalSelectedPoints = isAdditive
				? [...new Set([...selectedPoints, ...newSelectedPointIds])]
				: newSelectedPointIds;

			if (onSelectionChange) {
				updateSelectionCallback(finalSelectedPoints);
			}

			setIsDragging(false);
			setDragStart(null);
			setDragEnd(null);
		};

		const handleKeyDown = (event) =>
		{
			// Cancel dragging on Escape key
			if (event.key === 'Escape' && (isDragging || dragStart))
			{
				setIsDragging(false);
				setDragStart(null);
				setDragEnd(null);
				event.preventDefault();
			}
		};

		document.addEventListener('mousemove', handleMouseMove);
		document.addEventListener('mouseup', handleMouseUp);
		document.addEventListener('keydown', handleKeyDown);

		return () =>
		{
			document.removeEventListener('mousemove', handleMouseMove);
			document.removeEventListener('mouseup', handleMouseUp);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [enableSelection, dragStart, isDragging, dragEnd, selectedPoints, updateSelectionCallback, formatChartData]);

	// Clear selection
	const clearSelection = () =>
	{
		if (onClearSelection)
		{
			onClearSelection();
		}
	};

	const chartData = formatChartData();

	return (
		<div className="chart-container">
			{enableSelection && selectedPoints.length > 0 && (
				<div className="mb-4 flex justify-between items-center">
					<span className="text-sm text-gray-600">
						Selected: {selectedPoints.length} point{selectedPoints.length !== 1 ? 's' : ''}
					</span>
					<button
						onClick={clearSelection}
						className="px-3 py-1 text-sm bg-red-100 hover:bg-red-200 text-red-800 rounded"
					>
						Clear Selection
					</button>
				</div>
			)}

			<div
				style={{ height, width, position: 'relative' }}
				onMouseDown={handleMouseDown}
				className={enableSelection ? 'cursor-crosshair' : ''}
			>
				<ReactChart
					ref={chartRef}
					type={chartType}
					data={chartData}
					options={chartOptions}
				/>

				{/* Drag Selection Rectangle */}
				{isDragging && dragStart && dragEnd && enableSelection && (
					<div
						className="absolute border-2 border-blue-500 bg-blue-100 pointer-events-none"
						style={{
							left: Math.min(dragStart.x, dragEnd.x),
							top: Math.min(dragStart.y, dragEnd.y),
							width: Math.abs(dragEnd.x - dragStart.x),
							height: Math.abs(dragEnd.y - dragStart.y),
							backgroundColor: 'rgba(59, 130, 246, 0.1)',
							borderStyle: 'dashed',
							zIndex: 1000,
						}}
					/>
				)}
			</div>
		</div>
	);
}

export default Chart;