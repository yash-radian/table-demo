'use client';

import { useRef, useState, useCallback, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Plotly to avoid SSR issues
const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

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

export function PlotlyChart({
	chartType = 'line',
	chartTypes, // Array of chart types for mixed charts e.g., ['bar', 'line']
	data = [],
	xlabel = '',
	ylabel = '',
	colors = defaultColors,
	borderColors,
	borderWidth = 2,
	enableSelection = false,
	onSelectionChange,
	title = '',
	height = 400,
	width = '100%',
	selectionColor = '#FF0000', // Default red color for selected points
})
{
	const plotRef = useRef(null);
	const containerRef = useRef(null);
	const [selectedPoints, setSelectedPoints] = useState([]);
	const [plotlyData, setPlotlyData] = useState([]);
	const [layout, setLayout] = useState({});
	const [isDragging, setIsDragging] = useState(false);
	const [dragStart, setDragStart] = useState(null);
	const [dragEnd, setDragEnd] = useState(null);

	// Format data for Plotly
	const formatPlotlyData = useCallback(() => {
		if (!data || data.length === 0) {
			return [];
		}

		// Handle array of arrays (multiple datasets)
		if (Array.isArray(data) && Array.isArray(data[0])) {
			// For mixed chart types, use chartTypes array
			if (chartTypes && Array.isArray(chartTypes)) {
				const maxLength = Math.max(...data.map(arr => arr.length));
				const xValues = Array.from({ length: maxLength }, (_, index) => `Item ${index + 1}`);
				
				return data.map((dataArray, datasetIndex) => {
					const currentChartType = chartTypes[datasetIndex % chartTypes.length];
					const datasetBorderColor = borderColors 
						? (Array.isArray(borderColors) ? borderColors[datasetIndex % borderColors.length] : borderColors)
						: colors[datasetIndex % colors.length];

					const baseTrace = {
						x: xValues,
						y: dataArray,
						name: `Dataset ${datasetIndex + 1}`,
						line: {
							color: datasetBorderColor,
							width: borderWidth,
						},
						marker: {
							color: colors[datasetIndex % colors.length],
							line: {
								color: datasetBorderColor,
								width: borderWidth,
							}
						},
					};

					// Configure based on chart type
					if (currentChartType === 'scatter') {
						return {
							...baseTrace,
							type: 'scatter',
							mode: 'markers',
							marker: {
								...baseTrace.marker,
								size: 8,
							}
						};
					} else if (currentChartType === 'bar') {
						return {
							...baseTrace,
							type: 'bar',
							marker: {
								color: colors[datasetIndex % colors.length],
								line: {
									color: datasetBorderColor,
									width: borderWidth,
								}
							}
						};
					} else {
						// Line chart
						return {
							...baseTrace,
							type: 'scatter',
							mode: 'lines+markers',
						};
					}
				});
			}
			else if (chartType === 'scatter') {
				// For scatter charts with multiple datasets
				return data.map((dataArray, datasetIndex) => {
					const datasetBorderColor = borderColors 
						? (Array.isArray(borderColors) ? borderColors[datasetIndex % borderColors.length] : borderColors)
						: colors[datasetIndex % colors.length];
					
					return {
						x: dataArray.map((_, index) => index + 1),
						y: dataArray,
						type: 'scatter',
						mode: 'markers',
						name: `Dataset ${datasetIndex + 1}`,
						marker: {
							color: colors[datasetIndex % colors.length],
							size: 8,
							line: {
								color: datasetBorderColor,
								width: borderWidth,
							}
						},
					};
				});
			}
			else {
				// For line/bar charts with multiple datasets
				const maxLength = Math.max(...data.map(arr => arr.length));
				const xValues = Array.from({ length: maxLength }, (_, index) => `Item ${index + 1}`);
				
				return data.map((dataArray, datasetIndex) => {
					const datasetBorderColor = borderColors 
						? (Array.isArray(borderColors) ? borderColors[datasetIndex % borderColors.length] : borderColors)
						: colors[datasetIndex % colors.length];

					const baseTrace = {
						x: xValues,
						y: dataArray,
						name: `Dataset ${datasetIndex + 1}`,
						marker: {
							color: colors[datasetIndex % colors.length],
							line: {
								color: datasetBorderColor,
								width: borderWidth,
							}
						},
					};

					if (chartType === 'bar') {
						return {
							...baseTrace,
							type: 'bar',
						};
					} else {
						return {
							...baseTrace,
							type: 'scatter',
							mode: 'lines+markers',
							line: {
								color: datasetBorderColor,
								width: borderWidth,
							},
						};
					}
				});
			}
		}

		// Handle simple array of numbers
		if (Array.isArray(data) && typeof data[0] === 'number') {
			const xValues = data.map((_, index) => `Item ${index + 1}`);
			
			if (chartType === 'scatter') {
				return [{
					x: xValues.map((_, index) => index + 1),
					y: data,
					type: 'scatter',
					mode: 'markers',
					name: title || 'Dataset 1',
					marker: {
						color: colors[0],
						size: 8,
						line: {
							color: borderColors ? (Array.isArray(borderColors) ? borderColors[0] : borderColors) : colors[0],
							width: borderWidth,
						}
					},
				}];
			} else if (chartType === 'pie' || chartType === 'doughnut') {
				return [{
					values: data,
					labels: xValues,
					type: 'pie',
					hole: chartType === 'doughnut' ? 0.6 : 0,
					marker: {
						colors: colors.slice(0, data.length),
						line: {
							color: borderColors ? (Array.isArray(borderColors) ? borderColors[0] : borderColors) : '#FFFFFF',
							width: borderWidth,
						}
					},
				}];
			} else if (chartType === 'bar') {
				return [{
					x: xValues,
					y: data,
					type: 'bar',
					name: title || 'Dataset 1',
					marker: {
						color: colors[0],
						line: {
							color: borderColors ? (Array.isArray(borderColors) ? borderColors[0] : borderColors) : colors[0],
							width: borderWidth,
						}
					},
				}];
			} else {
				// Line or area chart
				return [{
					x: xValues,
					y: data,
					type: 'scatter',
					mode: chartType === 'area' ? 'lines' : 'lines+markers',
					fill: chartType === 'area' ? 'tozeroy' : 'none',
					name: title || 'Dataset 1',
					line: {
						color: borderColors ? (Array.isArray(borderColors) ? borderColors[0] : borderColors) : colors[0],
						width: borderWidth,
					},
					marker: {
						color: colors[0],
					},
				}];
			}
		}

		// Handle Chart.js format (with labels and datasets)
		if (data.labels && data.datasets) {
			return data.datasets.map((dataset, index) => {
				const datasetBorderColor = dataset.borderColor || 
					(borderColors 
						? (Array.isArray(borderColors) ? borderColors[index % borderColors.length] : borderColors)
						: colors[index % colors.length]);

				const baseTrace = {
					x: data.labels,
					y: dataset.data,
					name: dataset.label || `Dataset ${index + 1}`,
					marker: {
						color: dataset.backgroundColor || colors[index % colors.length],
						line: {
							color: datasetBorderColor,
							width: dataset.borderWidth || borderWidth,
						}
					},
				};

				if (chartType === 'pie' || chartType === 'doughnut') {
					return {
						values: dataset.data,
						labels: data.labels,
						type: 'pie',
						hole: chartType === 'doughnut' ? 0.6 : 0,
						marker: {
							colors: Array.isArray(dataset.backgroundColor) ? dataset.backgroundColor : colors.slice(0, dataset.data.length),
							line: {
								color: datasetBorderColor,
								width: dataset.borderWidth || borderWidth,
							}
						},
					};
				} else if (chartType === 'bar' || chartTypes?.[index] === 'bar') {
					return {
						...baseTrace,
						type: 'bar',
					};
				} else {
					return {
						...baseTrace,
						type: 'scatter',
						mode: 'lines+markers',
						line: {
							color: datasetBorderColor,
							width: dataset.borderWidth || borderWidth,
						},
					};
				}
			});
		}

		return [];
	}, [data, colors, borderColors, borderWidth, chartType, chartTypes, title]);

	// Create layout for Plotly
	const createLayout = useCallback(() => {
		const baseLayout = {
			width: width === '100%' ? undefined : width,
			height: height,
			title: title ? {
				text: title,
				font: { size: 16 }
			} : undefined,
			xaxis: {
				title: xlabel ? {
					text: xlabel,
					font: { weight: 'bold' }
				} : undefined,
				showgrid: true,
				gridcolor: 'rgba(0, 0, 0, 0.1)',
				zeroline: true,
			},
			yaxis: {
				title: ylabel ? {
					text: ylabel,
					font: { weight: 'bold' }
				} : undefined,
				showgrid: true,
				gridcolor: 'rgba(0, 0, 0, 0.1)',
				zeroline: true,
			},
			showlegend: true,
			legend: {
				orientation: 'h',
				y: -0.2
			},
			plot_bgcolor: 'rgba(0,0,0,0)',
			paper_bgcolor: 'rgba(0,0,0,0)',
			margin: {
				l: 50,
				r: 50,
				t: title ? 80 : 50,
				b: 80
			},
			dragmode: false, // Disable Plotly's built-in drag selection
		};

		// Hide axes for pie charts
		if (chartType === 'pie' || chartType === 'doughnut') {
			baseLayout.xaxis = { visible: false };
			baseLayout.yaxis = { visible: false };
			baseLayout.showlegend = true;
			baseLayout.legend = { orientation: 'v', x: 1.05, y: 0.5 };
		}

		return baseLayout;
	}, [width, height, title, xlabel, ylabel, chartType, enableSelection]);

	// Update plotly data and layout when props change
	useEffect(() => {
		const newData = formatPlotlyData();
		const newLayout = createLayout();
		
		// Apply selection highlighting
		if (enableSelection && selectedPoints.length > 0) {
			const highlightedData = newData.map((trace, traceIndex) => {
				const highlightedTrace = { ...trace };
				
				if (trace.type === 'pie') {
					// For pie charts, highlight selected slices
					const colors = Array.isArray(trace.marker.colors) ? [...trace.marker.colors] : [trace.marker.colors];
					selectedPoints.forEach(pointId => {
						const [, , pointIndex] = pointId.split('-').map(Number);
						if (pointIndex !== undefined && pointIndex < colors.length) {
							colors[pointIndex] = selectionColor;
						}
					});
					highlightedTrace.marker = {
						...trace.marker,
						colors: colors
					};
				} else {
					// For other charts, highlight selected points
					const markerColors = Array.isArray(trace.y) ? trace.y.map(() => trace.marker.color) : [trace.marker.color];
					const markerSizes = Array.isArray(trace.y) ? trace.y.map(() => trace.marker.size || 6) : [trace.marker.size || 6];
					
					selectedPoints.forEach(pointId => {
						const [traceIdx, pointIndex] = pointId.split('-').map(Number);
						if (traceIdx === traceIndex && pointIndex !== undefined && pointIndex < markerColors.length) {
							markerColors[pointIndex] = selectionColor;
							markerSizes[pointIndex] = (markerSizes[pointIndex] || 6) + 4; // Increase size
						}
					});
					
					highlightedTrace.marker = {
						...trace.marker,
						color: markerColors,
						size: markerSizes
					};
				}
				
				return highlightedTrace;
			});
			setPlotlyData(highlightedData);
		} else {
			setPlotlyData(newData);
		}
		
		setLayout(newLayout);
	}, [data, formatPlotlyData, createLayout, enableSelection, selectedPoints, selectionColor]);

	// Handle mouse down for drag selection
	const handleMouseDown = useCallback((event) => {
		if (!enableSelection || !containerRef.current) return;

		// Only handle left mouse button
		if (event.button !== 0) return;

		const rect = containerRef.current.getBoundingClientRect();
		const x = event.clientX - rect.left;
		const y = event.clientY - rect.top;

		setDragStart({ x, y });
		setDragEnd({ x, y });
		setIsDragging(false);

		event.preventDefault();
	}, [enableSelection]);

	// Handle click selection for individual points
	const handlePlotClick = useCallback((eventData) => {
		if (!enableSelection || isDragging || !eventData || !eventData.points || eventData.points.length === 0) return;

		const point = eventData.points[0];
		const pointId = `${point.curveNumber}-${point.pointIndex}`;

		const newSelectedPoints = selectedPoints.includes(pointId)
			? selectedPoints.filter(id => id !== pointId)
			: [...selectedPoints, pointId];

		setSelectedPoints(newSelectedPoints);

		if (onSelectionChange) {
			const selectedData = newSelectedPoints.map(id => {
				const [curveNumber, pointIndex] = id.split('-').map(Number);
				const plotData = plotlyData[curveNumber];
				if (!plotData || !plotData.y || plotData.y[pointIndex] === undefined) return null;
				
				return {
					seriesIndex: curveNumber,
					pointIndex: pointIndex,
					value: plotData.y[pointIndex],
					label: Array.isArray(plotData.x) ? plotData.x[pointIndex] : `Point ${pointIndex + 1}`,
					seriesName: plotData.name || `Series ${curveNumber + 1}`
				};
			}).filter(Boolean);
			onSelectionChange(selectedData);
		}
	}, [enableSelection, isDragging, selectedPoints, onSelectionChange, plotlyData]);

	// Calculate chart area boundaries for Plotly (similar to Chart.js)
	const getChartArea = useCallback((rect) => {
		// Plotly margins - approximate based on layout
		const margins = {
			left: 50,
			right: 50,
			top: title ? 80 : 50,
			bottom: 80
		};
		
		return {
			left: margins.left,
			right: rect.width - margins.right,
			top: margins.top,
			bottom: rect.height - margins.bottom
		};
	}, [title]);

	// Handle drag selection with mouse events (similar to Chart.js implementation)
	useEffect(() => {
		if (!enableSelection || !dragStart) return;

		const handleMouseMove = (event) => {
			if (!containerRef.current || !dragStart) return;

			const rect = containerRef.current.getBoundingClientRect();
			let x = event.clientX - rect.left;
			let y = event.clientY - rect.top;

			// Constrain dragging to container boundaries
			x = Math.max(0, Math.min(x, rect.width));
			y = Math.max(0, Math.min(y, rect.height));

			// Start dragging if moved more than 5px
			const distance = Math.abs(x - dragStart.x) + Math.abs(y - dragStart.y);
			if (distance > 5) {
				setIsDragging(true);
			}

			setDragEnd({ x, y });
		};

		const handleMouseUp = (event) => {
			if (!isDragging || !dragStart || !dragEnd || !containerRef.current) {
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

			const rect = containerRef.current.getBoundingClientRect();
			const chartArea = getChartArea(rect);

			// Find points within selection rectangle by estimating their positions
			const newSelectedPointIds = [];

			plotlyData.forEach((trace, traceIndex) => {
				if (!trace.x || !trace.y) return;

				trace.x.forEach((xVal, pointIndex) => {
					const yVal = trace.y[pointIndex];
					if (yVal === undefined || yVal === null) return;

					// Estimate point position based on data values and chart area
					// This is a rough approximation - in a real implementation you'd need to
					// use Plotly's coordinate conversion methods
					const xRange = Math.max(...plotlyData.flatMap(t => t.x || [])) - Math.min(...plotlyData.flatMap(t => t.x || []));
					const yRange = Math.max(...plotlyData.flatMap(t => t.y || [])) - Math.min(...plotlyData.flatMap(t => t.y || []));
					
					const xMin = Math.min(...plotlyData.flatMap(t => t.x || []));
					const yMin = Math.min(...plotlyData.flatMap(t => t.y || []));
					
					const xPos = chartArea.left + ((typeof xVal === 'number' ? xVal - xMin : pointIndex) / (xRange || 1)) * (chartArea.right - chartArea.left);
					const yPos = chartArea.bottom - ((yVal - yMin) / (yRange || 1)) * (chartArea.bottom - chartArea.top);

					// Check if point is within selection rectangle
					if (xPos >= selectionRect.left &&
						xPos <= selectionRect.right &&
						yPos >= selectionRect.top &&
						yPos <= selectionRect.bottom) {
						
						const pointId = `${traceIndex}-${pointIndex}`;
						newSelectedPointIds.push(pointId);
					}
				});
			});

			// Update selection (add to existing if Ctrl/Cmd is pressed)
			const isAdditive = event.ctrlKey || event.metaKey;
			const finalSelectedPoints = isAdditive
				? [...new Set([...selectedPoints, ...newSelectedPointIds])]
				: newSelectedPointIds;

			setSelectedPoints(finalSelectedPoints);

			if (onSelectionChange) {
				const selectedData = finalSelectedPoints.map(id => {
					const [curveNumber, pointIndex] = id.split('-').map(Number);
					const plotData = plotlyData[curveNumber];
					if (!plotData || !plotData.y || plotData.y[pointIndex] === undefined) return null;
					
					return {
						seriesIndex: curveNumber,
						pointIndex: pointIndex,
						value: plotData.y[pointIndex],
						label: Array.isArray(plotData.x) ? plotData.x[pointIndex] : `Point ${pointIndex + 1}`,
						seriesName: plotData.name || `Series ${curveNumber + 1}`
					};
				}).filter(Boolean);
				onSelectionChange(selectedData);
			}

			setIsDragging(false);
			setDragStart(null);
			setDragEnd(null);
		};

		const handleKeyDown = (event) => {
			// Cancel dragging on Escape key
			if (event.key === 'Escape' && (isDragging || dragStart)) {
				setIsDragging(false);
				setDragStart(null);
				setDragEnd(null);
				event.preventDefault();
			}
		};

		document.addEventListener('mousemove', handleMouseMove);
		document.addEventListener('mouseup', handleMouseUp);
		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('mousemove', handleMouseMove);
			document.removeEventListener('mouseup', handleMouseUp);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [enableSelection, dragStart, isDragging, dragEnd, selectedPoints, onSelectionChange, plotlyData, getChartArea]);

	// Clear selection
	const clearSelection = useCallback(() => {
		setSelectedPoints([]);
		if (onSelectionChange) {
			onSelectionChange([]);
		}
	}, [onSelectionChange]);

	const config = useMemo(() => ({
		displayModeBar: true,
		modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d', 'autoScale2d', 'resetScale2d'],
		displaylogo: false,
		responsive: true,
		staticPlot: enableSelection, // Disable Plotly interactions when we have custom selection
	}), [enableSelection]);

	return (
		<div className="plotly-chart-container">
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
				ref={containerRef}
				style={{ height, width, position: 'relative' }}
				onMouseDown={handleMouseDown}
				className={enableSelection ? 'cursor-crosshair' : ''}
			>
				{typeof window !== 'undefined' && (
					<Plot
						ref={plotRef}
						data={plotlyData}
						layout={layout}
						config={config}
						onClick={handlePlotClick}
						useResizeHandler={true}
						style={{ width: '100%', height: '100%' }}
					/>
				)}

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

export default PlotlyChart;