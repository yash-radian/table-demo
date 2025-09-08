'use client';

import { useMemo, useState, useCallback, useRef, useEffect } from 'react';
import { AgCharts } from 'ag-charts-react';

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

export function AgChart({
	chartType = 'line',
	chartTypes, // Array of chart types for mixed charts e.g., ['bar', 'line']
	data = [],
	xlabel = '',
	ylabel = '',
	colors = defaultColors,
	borderColors,
	borderWidth = 2,
	title = '',
	height = 400,
	width = '100%',
	enableSelection = false,
	onSelectionChange,
	scaleSize = 'normal', // 'small', 'normal', 'large'
	yAxisMax,
	yAxisMin,
})
{
	const [selectedPoints, setSelectedPoints] = useState([]);
	const [isDragging, setIsDragging] = useState(false);
	const [dragStart, setDragStart] = useState(null);
	const [dragEnd, setDragEnd] = useState(null);
	const chartRef = useRef(null);
	const chartInstanceRef = useRef(null);

	// Format data for AG Charts - moved outside options to be accessible
	const formatChartData = useCallback(() =>
	{
		if (!data || data.length === 0)
		{
			return [];
		}

		// Handle simple array of numbers
		if (Array.isArray(data) && typeof data[0] === 'number')
		{
			return data.map((value, index) => ({
				category: `Item ${index + 1}`,
				value: value
			}));
		}

		// Handle array of arrays (multiple datasets)
		if (Array.isArray(data) && Array.isArray(data[0]))
		{
			const maxLength = Math.max(...data.map(arr => arr.length));
			const formattedData = [];

			for (let i = 0; i < maxLength; i++)
			{
				const dataPoint = { category: `Item ${i + 1}` };
				data.forEach((dataset, datasetIndex) =>
				{
					dataPoint[`series${datasetIndex}`] = dataset[i] || 0;
				});
				formattedData.push(dataPoint);
			}
			return formattedData;
		}

		// Handle Chart.js format (with labels and datasets)
		if (data.labels && data.datasets)
		{
			return data.labels.map((label, index) =>
			{
				const dataPoint = { category: label };
				data.datasets.forEach((dataset, datasetIndex) =>
				{
					dataPoint[`series${datasetIndex}`] = dataset.data[index] || 0;
				});
				return dataPoint;
			});
		}

		return [];
	}, [data]);

	const chartData = useMemo(() => formatChartData(), [formatChartData]);

	// Get scale configuration based on size
	const getScaleConfig = useCallback(() =>
	{
		const configs = {
			small: {
				labelFontSize: 8,
				titleFontSize: 9,
				labelPadding: 1,
				tickSize: 3,
				legendFontSize: 9,
				legendMarkerSize: 8,
				legendPaddingX: 4,
				legendPaddingY: 1,
				legendSpacing: 12,
				legendMargin: 3,
			},
			normal: {
				labelFontSize: 10,
				titleFontSize: 12,
				labelPadding: 3,
				tickSize: 5,
				legendFontSize: 11,
				legendMarkerSize: 12,
				legendPaddingX: 8,
				legendPaddingY: 3,
				legendSpacing: 16,
				legendMargin: 8,
			},
			large: {
				labelFontSize: 12,
				titleFontSize: 14,
				labelPadding: 5,
				tickSize: 6,
				legendFontSize: 13,
				legendMarkerSize: 15,
				legendPaddingX: 12,
				legendPaddingY: 5,
				legendSpacing: 20,
				legendMargin: 12,
			},
		};
		return configs[scaleSize] || configs.normal;
	}, [scaleSize]);

	// Calculate automatic scale based on current data
	const getAutoScale = useCallback(() =>
	{
		const getAllDataValues = () =>
		{
			const values = [];

			if (!data || data.length === 0) return [0];

			// Handle simple array of numbers
			if (Array.isArray(data) && typeof data[0] === 'number')
			{
				values.push(...data);
			}
			// Handle array of arrays (multiple datasets)
			else if (Array.isArray(data) && Array.isArray(data[0]))
			{
				data.forEach(dataset => values.push(...dataset));
			}
			// Handle Chart.js format (with labels and datasets)
			else if (data.labels && data.datasets)
			{
				data.datasets.forEach(dataset => values.push(...dataset.data));
			}

			return values.length > 0 ? values : [0];
		};

		const allValues = getAllDataValues();
		const maxValue = Math.max(...allValues);

		// Add 10% padding above max value for better visualization
		const paddedMax = Math.ceil(maxValue * 1.1);

		// Ensure minimum scale of at least 10 for very small values
		return Math.max(paddedMax, 10);
	}, [data]);

	// Handle node click selection
	const handleNodeClick = useCallback((event) =>
	{
		if (!enableSelection || isDragging) return;

		const { seriesId, datum, yKey } = event;
		const pointId = `${seriesId}-${datum.category}-${datum[yKey] || datum.value}`;

		const newSelectedPoints = selectedPoints.includes(pointId)
			? selectedPoints.filter(id => id !== pointId)
			: [...selectedPoints, pointId];

		setSelectedPoints(newSelectedPoints);

		// Force AG Charts to re-render
		if (chartInstanceRef.current && chartInstanceRef.current.chart) {
			console.log('🔄 Forcing AG Chart re-render after node click');
			try {
				chartInstanceRef.current.chart.update();
			} catch (error) {
				console.warn('Chart update error:', error);
			}
		}

		if (onSelectionChange)
		{
			const selectedData = newSelectedPoints.map(id =>
			{
				const [series, category, value] = id.split('-');
				return {
					seriesId: series,
					category,
					value: parseFloat(value),
					label: category
				};
			});
			onSelectionChange(selectedData);
		}
	}, [enableSelection, selectedPoints, onSelectionChange, isDragging]);

	// Calculate chart area boundaries (excluding axes, legend, etc.)
	const getChartArea = useCallback((rect) =>
	{
		// More accurate margins based on AG Charts actual rendering
		const baseMargins = {
			left: Math.max(40, rect.width * 0.08),    // Y-axis labels and title
			right: Math.max(20, rect.width * 0.02),   // Right padding
			top: Math.max(50, rect.height * 0.12),    // Title and legend
			bottom: Math.max(40, rect.height * 0.08)  // X-axis labels
		};
		
		return {
			left: baseMargins.left,
			right: rect.width - baseMargins.right,
			top: baseMargins.top,
			bottom: rect.height - baseMargins.bottom
		};
	}, []);

	// Handle mouse down for drag selection
	const handleMouseDown = useCallback((event) =>
	{
		if (!enableSelection || !chartRef.current) return;

		// Only handle left mouse button
		if (event.button !== 0) return;

		const rect = chartRef.current.getBoundingClientRect();
		const x = event.clientX - rect.left;
		const y = event.clientY - rect.top;

		console.log('🟢 Mouse down at:', { x, y }, 'Chart bounds:', rect);

		setDragStart({ x, y });
		setDragEnd({ x, y });
		setIsDragging(false);

		event.preventDefault();
	}, [enableSelection]);

	// Drag selection with mouse events
	useEffect(() =>
	{
		if (!enableSelection || !dragStart) return;

		const handleMouseMove = (event) =>
		{
			if (!chartRef.current || !dragStart) return;

			const rect = chartRef.current.getBoundingClientRect();
			let x = event.clientX - rect.left;
			let y = event.clientY - rect.top;

			// Constrain mouse position to container bounds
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

			console.log('🔥 Starting DOM-based point selection');

			// Calculate selection rectangle
			const selectionRect = {
				left: Math.min(dragStart.x, dragEnd.x),
				right: Math.max(dragStart.x, dragEnd.x),
				top: Math.min(dragStart.y, dragEnd.y),
				bottom: Math.max(dragStart.y, dragEnd.y)
			};

			console.log('Selection rectangle:', selectionRect);
			
			// Find all visible chart points in the DOM
			const newSelectedPointIds = [];
			const chartContainer = chartRef.current;
			
			// Look for AG Charts SVG elements
			const svgElements = chartContainer.querySelectorAll('svg');
			console.log(`Found ${svgElements.length} SVG elements`);
			
			svgElements.forEach((svg, svgIndex) => {
				// Get all circle, rect, and path elements that might be data points
				const dataElements = svg.querySelectorAll('circle, rect, path[d*="M"], g[class*="marker"], g[class*="bar"]');
				console.log(`SVG ${svgIndex}: Found ${dataElements.length} potential data elements`);
				
				dataElements.forEach((element, elementIndex) => {
					try {
						// Get the bounding box of the element
						const bbox = element.getBoundingClientRect();
						const containerRect = chartContainer.getBoundingClientRect();
						
						// Convert to container-relative coordinates
						const elementX = bbox.left - containerRect.left + (bbox.width / 2);
						const elementY = bbox.top - containerRect.top + (bbox.height / 2);
						
						// Check if element center is within selection rectangle
						if (elementX >= selectionRect.left && 
							elementX <= selectionRect.right && 
							elementY >= selectionRect.top && 
							elementY <= selectionRect.bottom) {
							
							console.log(`✅ Element ${elementIndex} is selected at (${elementX.toFixed(1)}, ${elementY.toFixed(1)})`);
							
							// Try to identify which data point this represents
							// Look for parent elements or attributes that might give us data info
							let parentElement = element.parentElement;
							let attempts = 0;
							
							while (parentElement && attempts < 5) {
								// Check for data attributes or class names
								const classes = parentElement.className?.baseVal || parentElement.className || '';
								const id = parentElement.id || '';
								
								if (classes.includes('series') || classes.includes('data') || 
									id.includes('series') || id.includes('data')) {
									console.log(`Found data parent:`, { classes, id });
									break;
								}
								
								parentElement = parentElement.parentElement;
								attempts++;
							}
							
							// Create a unique ID for this selected element
							// Since we can't reliably determine exact data point mapping,
							// we'll use position-based indexing within chart data
							if (chartData && chartData.length > 0) {
								// Estimate which data index this might be based on X position
								const chartArea = getChartArea(containerRect);
								const relativeX = (elementX - chartArea.left) / (chartArea.right - chartArea.left);
								const estimatedIndex = Math.round(relativeX * (chartData.length - 1));
								
								if (estimatedIndex >= 0 && estimatedIndex < chartData.length) {
									const dataItem = chartData[estimatedIndex];
									
									// Add all series for this data point
									Object.keys(dataItem).forEach(key => {
										if (key === 'category') return;
										
										const seriesIndex = key.replace('series', '') || '0';
										const value = dataItem[key];
										
										if (value !== undefined && value !== null) {
											const pointId = `series${seriesIndex}-${dataItem.category}-${value}`;
											if (!newSelectedPointIds.includes(pointId)) {
												newSelectedPointIds.push(pointId);
												console.log(`📍 Mapped to data point: ${pointId}`);
											}
										}
									});
								}
							}
						}
					} catch (error) {
						console.warn('Error processing element:', error);
					}
				});
			});

			console.log(`🎯 Final selection: ${newSelectedPointIds.length} points`, newSelectedPointIds);

			// Update selection (add to existing if Ctrl/Cmd is pressed)
			const isAdditive = event.ctrlKey || event.metaKey;
			const finalSelectedPoints = isAdditive
				? [...new Set([...selectedPoints, ...newSelectedPointIds])]
				: newSelectedPointIds;

			console.log('🟡 Updating selectedPoints state from:', selectedPoints, 'to:', finalSelectedPoints);
			setSelectedPoints(finalSelectedPoints);

			// Force AG Charts to re-render by triggering a state update
			if (chartInstanceRef.current && chartInstanceRef.current.chart) {
				console.log('🔄 Forcing AG Chart re-render');
				try {
					chartInstanceRef.current.chart.update();
				} catch (error) {
					console.warn('Chart update error:', error);
				}
			}

			if (onSelectionChange) {
				const selectedData = finalSelectedPoints.map(id => {
					const [series, category, value] = id.split('-');
					return {
						seriesId: series,
						category,
						value: parseFloat(value),
						label: category
					};
				});
				onSelectionChange(selectedData);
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
	}, [enableSelection, dragStart, isDragging, dragEnd, selectedPoints, onSelectionChange, chartData, getAutoScale, getChartArea]);

	// Clear selection function
	const clearSelection = useCallback(() =>
	{
		setSelectedPoints([]);
		if (onSelectionChange)
		{
			onSelectionChange([]);
		}
	}, [onSelectionChange]);

	const options = useMemo(() =>
	{
		// Create series based on data format
		const createSeries = () =>
		{
			if (Array.isArray(data) && typeof data[0] === 'number')
			{
				// Single dataset
				return [{
					type: chartType,
					xKey: 'category',
					yKey: 'value',
					stroke: borderColors ? (Array.isArray(borderColors) ? borderColors[0] : borderColors) : colors[0],
					fill: chartType === 'area' ? colors[0] + '80' : colors[0],
					strokeWidth: borderWidth,
					marker: chartType === 'line' ? {
						fill: colors[0],
						stroke: borderColors ? (Array.isArray(borderColors) ? borderColors[0] : borderColors) : colors[0],
						strokeWidth: borderWidth,
						size: 6,
					} : undefined,
					itemStyler: enableSelection ? (params) =>
					{
						const pointId = `series0-${params.datum.category}-${params.datum.value}`;
						const isSelected = selectedPoints.includes(pointId);
						
						// Force re-render by checking selection state
						if (isSelected) {
							console.log(`🔴 HIGHLIGHTING SELECTED POINT: ${pointId}`);
							
							// Return very prominent styling for selected points
							const highlightStyle = {
								fill: '#FF0000',
								stroke: '#CC0000', 
								strokeWidth: 4,
								fillOpacity: 1,
								strokeOpacity: 1,
								size: chartType === 'line' || chartType === 'scatter' ? 12 : undefined,
							};
							
							// For bars, use different highlight approach
							if (chartType === 'bar') {
								highlightStyle.fill = '#FF3333';
								highlightStyle.fillOpacity = 0.9;
								highlightStyle.strokeWidth = 3;
							}
							
							console.log(`🎨 Applying highlight style:`, highlightStyle);
							return highlightStyle;
						}

						// Return default styling for non-selected points
						return {
							fill: colors[0],
							fillOpacity: 0.7,
						};
					} : undefined,
				}];
			}

			// Multiple datasets
			const seriesCount = Array.isArray(data[0]) ? data.length : (data.datasets ? data.datasets.length : 1);
			const series = [];

			for (let i = 0; i < seriesCount; i++)
			{
				const seriesColor = colors[i % colors.length];
				const seriesBorderColor = borderColors
					? (Array.isArray(borderColors) ? borderColors[i % borderColors.length] : borderColors)
					: seriesColor;

				const seriesName = data.datasets ? data.datasets[i].label : `Dataset ${i + 1}`;

				// Determine series type - use chartTypes array if provided, otherwise use chartType
				const currentSeriesType = chartTypes && chartTypes[i] ? chartTypes[i] : chartType;

				// Configure series based on type
				const seriesConfig = {
					type: getAgChartType(currentSeriesType),
					xKey: 'category',
					yKey: `series${i}`,
					name: seriesName,
					stroke: seriesBorderColor,
					strokeWidth: borderWidth,
					itemStyler: enableSelection ? (params) =>
					{
						const pointId = `series${i}-${params.datum.category}-${params.datum[`series${i}`]}`;
						const isSelected = selectedPoints.includes(pointId);
						
						// Force re-render with prominent selection highlighting
						if (isSelected) {
							console.log(`🔴 HIGHLIGHTING MULTI-SERIES POINT: ${pointId}`);
							
							const highlightStyle = {
								fill: '#FF0000',
								stroke: '#CC0000',
								strokeWidth: 4,
								fillOpacity: 1,
								strokeOpacity: 1,
							};

							// Type-specific highlighting
							if (currentSeriesType === 'line' || currentSeriesType === 'scatter') {
								highlightStyle.size = 12; // Larger markers
							} else if (currentSeriesType === 'bar') {
								highlightStyle.fill = '#FF3333';
								highlightStyle.fillOpacity = 0.9;
								highlightStyle.strokeWidth = 3;
							}

							console.log(`🎨 Multi-series highlight style:`, highlightStyle);
							return highlightStyle;
						}

						// Default styling for non-selected points
						return {
							fill: seriesColor,
							fillOpacity: 0.7,
						};
					} : undefined,
				};

				// Add type-specific configurations
				if (currentSeriesType === 'line')
				{
					seriesConfig.marker = {
						fill: seriesColor,
						stroke: seriesBorderColor,
						strokeWidth: borderWidth,
						size: 6,
						// Enable marker styling for better selection visibility
						enabled: true,
					};
				} else if (currentSeriesType === 'bar')
				{
					seriesConfig.fill = seriesColor;
				} else if (currentSeriesType === 'area')
				{
					seriesConfig.fill = seriesColor + '80';
				}

				series.push(seriesConfig);
			}

			return series;
		};

		// Handle different chart types with configurable scaling
		const getAxes = () =>
		{
			if (chartType === 'pie' || chartType === 'doughnut')
			{
				return []; // Pie charts don't need axes
			}

			const config = getScaleConfig();

			return [
				{
					type: 'category',
					position: 'bottom',
					title: xlabel ? {
						text: xlabel,
						fontWeight: '600',
						fontSize: config.titleFontSize,
						color: '#374151'
					} : undefined,
					line: {
						color: '#D1D5DB', // Chart.js default border color
						width: 1,
					},
					tick: {
						color: '#D1D5DB',
						width: 1,
						size: config.tickSize,
					},
					label: {
						fontSize: config.labelFontSize,
						color: '#6B7280',
						padding: config.labelPadding + 2,
						fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif',
						fontWeight: '400',
					},
					gridLine: {
						style: [
							{
								stroke: 'rgba(0, 0, 0, 0.1)', // Chart.js default grid color
								strokeWidth: 1,
							}
						]
					},
				},
				{
					type: 'number',
					position: 'left',
					title: ylabel ? {
						text: ylabel,
						fontWeight: '600',
						fontSize: config.titleFontSize,
						color: '#374151'
					} : undefined,
					line: {
						color: '#D1D5DB',
						width: 1,
					},
					tick: {
						color: '#D1D5DB',
						width: 1,
						size: config.tickSize,
					},
					label: {
						fontSize: config.labelFontSize,
						color: '#6B7280',
						padding: config.labelPadding + 2,
						fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif',
						fontWeight: '400',
					},
					gridLine: {
						style: [
							{
								stroke: 'rgba(0, 0, 0, 0.1)', // Chart.js default grid color
								strokeWidth: 1,
							}
						]
					},
					min: yAxisMin !== undefined ? yAxisMin : 0,
					max: yAxisMax !== undefined ? yAxisMax : getAutoScale(),
					nice: yAxisMax === undefined, // Only use nice when no explicit max is set
					tick: {
						count: 8, // Better tick density
					},
				},
			];
		};

		// Convert chart types to AG Charts equivalents
		const getAgChartType = (type = chartType) =>
		{
			switch (type)
			{
				case 'bar':
					return 'bar';
				case 'line':
					return 'line';
				case 'area':
					return 'area';
				case 'scatter':
					return 'scatter';
				case 'pie':
					return 'pie';
				case 'doughnut':
					return 'donut';
				default:
					return 'line';
			}
		};

		// Special handling for pie/donut charts
		if (chartType === 'pie' || chartType === 'doughnut')
		{
			const pieData = Array.isArray(data) && typeof data[0] === 'number'
				? data.map((value, index) => ({
					category: `Slice ${index + 1}`,
					value: value
				}))
				: chartData;

			return {
				data: pieData,
				title: title ? {
					text: title,
					fontSize: 16,
					fontWeight: 'bold',
				} : undefined,
				series: [{
					type: getAgChartType(),
					angleKey: 'value',
					labelKey: 'category',
					innerRadiusRatio: chartType === 'doughnut' ? 0.6 : 0,
					fills: colors.slice(0, pieData.length),
					strokes: borderColors ?
						(Array.isArray(borderColors) ? borderColors.slice(0, pieData.length) : [borderColors])
						: colors.slice(0, pieData.length),
					strokeWidth: borderWidth,
				}],
				height: height,
				width: width === '100%' ? undefined : width,
			};
		}

		return {
			data: chartData,
			title: title ? {
				text: title,
				fontSize: 16,
				fontWeight: '600',
				color: '#1F2937',
				spacing: 25,
			} : undefined,
			series: createSeries(),
			axes: getAxes(),
			height: height,
			width: width === '100%' ? undefined : width,
			background: {
				fill: 'rgba(255, 255, 255, 0)', // Transparent like Chart.js
			},
			padding: {
				top: 20,
				right: 25,
				bottom: 20,
				left: 25,
			},
			legend: {
				enabled: true,
				position: 'top',
				item: {
					marker: {
						size: getScaleConfig().legendMarkerSize,
						strokeWidth: 0,
					},
					label: {
						fontSize: getScaleConfig().legendFontSize,
						color: '#374151',
						fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif',
						fontWeight: '500',
					},
					paddingX: getScaleConfig().legendPaddingX + 4,
					paddingY: getScaleConfig().legendPaddingY + 2,
				},
				spacing: getScaleConfig().legendSpacing + 5,
				margin: getScaleConfig().legendMargin + 5,
				layoutHorizontalSpacing: 20,
				layoutVerticalSpacing: 10,
			},
			listeners: enableSelection ? {
				seriesNodeClick: handleNodeClick,
			} : {},
			// Disable built-in interactions to allow custom drag selection
			interaction: {
				enabled: enableSelection ? false : true,
			},
		};
	}, [data, chartType, chartTypes, xlabel, ylabel, title, height, width, colors, borderColors, borderWidth, enableSelection, selectedPoints, handleNodeClick, getScaleConfig, getAutoScale, yAxisMax, yAxisMin, chartData]);

	return (
		<div className="ag-chart-container">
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
				ref={chartRef}
				style={{ height, width, position: 'relative' }}
				className={enableSelection ? 'cursor-crosshair' : ''}
			>
				<AgCharts
					options={options}
					onChartReady={(params) =>
					{
						chartInstanceRef.current = params;
					}}
				/>

				{/* Invisible overlay to capture mouse events for drag selection */}
				{enableSelection && (
					<div
						style={{
							position: 'absolute',
							top: 0,
							left: 0,
							width: '100%',
							height: '100%',
							backgroundColor: 'transparent',
							zIndex: 10,
							pointerEvents: 'auto',
						}}
						onMouseDown={handleMouseDown}
					/>
				)}

				{/* Drag Selection Rectangle */}
				{isDragging && dragStart && dragEnd && enableSelection && (() =>
				{
					// Calculate constrained rectangle within chart area
					const containerRect = chartRef.current?.getBoundingClientRect();
					if (!containerRect) return null;

					const chartArea = getChartArea(containerRect);

					// Constrain selection rectangle to chart area
					const constrainedLeft = Math.max(chartArea.left, Math.min(dragStart.x, dragEnd.x));
					const constrainedRight = Math.min(chartArea.right, Math.max(dragStart.x, dragEnd.x));
					const constrainedTop = Math.max(chartArea.top, Math.min(dragStart.y, dragEnd.y));
					const constrainedBottom = Math.min(chartArea.bottom, Math.max(dragStart.y, dragEnd.y));

					// Only render if there's a valid constrained area
					if (constrainedLeft >= constrainedRight || constrainedTop >= constrainedBottom)
					{
						return null;
					}

					return (
						<div
							className="absolute border-2 border-blue-500 bg-blue-100 pointer-events-none"
							style={{
								left: constrainedLeft,
								top: constrainedTop,
								width: constrainedRight - constrainedLeft,
								height: constrainedBottom - constrainedTop,
								backgroundColor: 'rgba(59, 130, 246, 0.1)',
								borderStyle: 'dashed',
								zIndex: 20,
							}}
						/>
					);
				})()}
			</div>
		</div>
	);
}

export default AgChart;