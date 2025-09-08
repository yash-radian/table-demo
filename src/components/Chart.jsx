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
		TimeScale,
		ArcElement,
} from 'chart.js';
import { Chart as ReactChart } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import ChartDataLabels from 'chartjs-plugin-datalabels';

// Import specific chart components
import { BarChart } from './charts/BarChart';
import { LineChart } from './charts/LineChart';
import { PieChart } from './charts/PieChart';
import { ScatterChart } from './charts/ScatterChart';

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
	TimeScale,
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
	const [isDragging, setIsDragging] = useState(false);
	const [dragStart, setDragStart] = useState(null);
	const [dragEnd, setDragEnd] = useState(null);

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
					label: (context) =>
					{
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
				formatter: (value, context) =>
				{
					if (showPiePercentages)
					{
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

		if (onSelectionChange)
		{
			updateSelectionCallback(newSelectedPoints);
		}
	}

	// Update selection callback
	const updateSelectionCallback = useCallback((newSelectedPoints) =>
	{
		if (onSelectionChange)
		{
			const selectedData = newSelectedPoints.map(id =>
			{
				const [dsIndex, pointIndex] = id.split('-').map(Number);
				return {
					datasetIndex: dsIndex,
					pointIndex: pointIndex,
					value: data[pointIndex] || data.datasets?.[dsIndex]?.data?.[pointIndex],
					label: data.labels?.[pointIndex] || `Point ${pointIndex + 1}`,
					datasetLabel: data.datasets?.[dsIndex]?.label || 'Dataset'
				};
			}).filter(Boolean);

			onSelectionChange(selectedData);
		}
	}, [onSelectionChange, data]);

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
			const newSelectedPointIds = [];

			// Check each point to see if it's within the selection rectangle
			chart.data.datasets.forEach((dataset, datasetIndex) =>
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

			if (onSelectionChange)
			{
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
	}, [enableSelection, dragStart, isDragging, dragEnd, selectedPoints, updateSelectionCallback]);

	// Clear selection
	const clearSelection = () =>
	{
		if (onClearSelection)
		{
			onClearSelection();
		}
	};

	// Determine which chart component to render
	const renderChart = () =>
	{
		const commonProps = {
			chartRef,
			data,
			colors,
			borderColors,
			borderWidth,
			selectedPoints,
			selectionColor,
			enableHoverStyles,
			hoverBackgroundColor,
			hoverBorderColor,
			hoverBorderWidth,
			title,
			chartOptions,
			handleMouseDown,
			enableSelection,
			isDragging,
			dragStart,
			dragEnd,
			height,
			width
		};

		// Special case for Gantt charts - simple horizontal bar chart
		if (title?.includes('Gantt') || title?.includes('Timeline'))
		{
			console.log('Rendering Gantt chart with data:', data);
			
			// Simple horizontal bar chart options
			const ganttOptions = {
				indexAxis: 'y', // Make bars horizontal
				responsive: true,
				maintainAspectRatio: false,
				plugins: {
					legend: { display: false },
					datalabels: { display: false },
					title: {
						display: !!title,
						text: title,
						font: { size: 16, weight: 'bold' }
					}
				},
				scales: {
					x: {
						beginAtZero: true,
						grid: { display: true, color: '#F3F4F6' },
						ticks: { color: '#6B7280' },
						title: { display: true, text: 'Duration (Days)', color: '#374151' }
					},
					y: {
						type: 'category',
						grid: { display: false },
						ticks: { color: '#374151' }
					}
				},
				elements: {
					bar: {
						borderRadius: 4,
					}
				}
			};
			
			console.log('Gantt options:', ganttOptions);
			console.log('About to render ReactChart');
			
			return (
				<div 
					style={{ height, width, position: 'relative' }}
					onMouseDown={handleMouseDown}
					className={enableSelection ? 'cursor-crosshair' : ''}
				>
					<ReactChart
						ref={chartRef}
						type="bar"
						data={data}
						options={ganttOptions}
					/>
				</div>
			);
		}

		switch (chartType.toLowerCase())
		{
			case 'bar':
				return <BarChart {...commonProps} />;
			case 'line':
			case 'area':
				return <LineChart {...commonProps} />;
			case 'pie':
				return <PieChart
					{...commonProps}
					chartType="pie"
					showPieLabels={showPieLabels}
					showPiePercentages={showPiePercentages}
				/>;
			case 'doughnut':
				return <PieChart
					{...commonProps}
					chartType="doughnut"
					showPieLabels={showPieLabels}
					showPiePercentages={showPiePercentages}
				/>;
			case 'scatter':
				return <ScatterChart {...commonProps} />;
			default:
				return <LineChart {...commonProps} />;
		}
	};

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

			{renderChart()}
		</div>
	);
}

export default Chart;