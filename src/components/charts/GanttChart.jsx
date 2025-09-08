'use client';

import React from 'react';
import { BaseChart } from './BaseChart';

/**
 * Gantt Chart Component - Horizontal bar chart for timeline visualization
 */
export const GanttChart = ({ 
	chartRef, 
	data, 
	colors, 
	selectedPoints, 
	selectionColor = '#DC2626',
	title,
	...chartProps 
}) => {
	// Create chart data - just pass through the data as-is for now
	const chartData = React.useMemo(() => {
		// If we have standard chart data, use it
		if (data?.labels && data?.datasets) {
			return data;
		}
		
		// Default test data if nothing provided
		return {
			labels: ['Task 1', 'Task 2', 'Task 3', 'Task 4'],
			datasets: [{
				label: 'Duration',
				data: [5, 7, 3, 8],
				backgroundColor: ['#F59E0B', '#10B981', '#EF4444', '#8B5CF6'],
			}]
		};
	}, [data]);

	// Horizontal bar chart options
	const ganttOptions = {
		indexAxis: 'y', // Make it horizontal
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: { display: false },
			datalabels: { display: false },
			tooltip: {
				enabled: true,
				backgroundColor: 'white',
				titleColor: '#374151',
				bodyColor: '#374151',
				borderColor: '#E5E7EB',
				borderWidth: 1,
				cornerRadius: 8,
				displayColors: false,
				padding: 12,
			}
		},
		scales: {
			x: {
				beginAtZero: true,
				grid: {
					display: true,
					color: '#F3F4F6',
				},
				ticks: {
					color: '#6B7280',
					font: { size: 11 }
				}
			},
			y: {
				grid: { display: false },
				ticks: { color: '#374151' },
			}
		},
		elements: {
			bar: {
				borderRadius: 4,
			}
		}
	};

	return (
		<BaseChart
			chartType="bar"
			chartRef={chartRef}
			chartData={chartData}
			chartOptions={ganttOptions}
			{...chartProps}
		/>
	);
};