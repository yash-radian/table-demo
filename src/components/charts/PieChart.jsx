'use client';

import React from 'react';
import { BaseChart } from './BaseChart';

export const PieChart = ({ 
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
  showPieLabels,
  showPiePercentages,
  chartType,
  ...chartProps 
}) => {
  // Format data specifically for pie/doughnut charts
  const formatPieData = () => {
    if (!data || data.length === 0) {
      return { labels: [], datasets: [] };
    }

    // Handle simple array of numbers
    if (Array.isArray(data) && typeof data[0] === 'number') {
      return {
        labels: data.map((_, index) => `Item ${index + 1}`),
        datasets: [{
          label: title || 'Dataset 1',
          data: data,
          backgroundColor: data.map((_, i) => 
            selectedPoints.includes(`0-${i}`) ? selectionColor : colors[i % colors.length]
          ),
          // Add pie chart slice cutout effect for selected items
          offset: data.map((_, i) => 
            selectedPoints.includes(`0-${i}`) ? 10 : 0
          ),
          borderColor: borderColors?.[0] || colors[0],
          borderWidth: borderWidth,
          // Add hover styles if enabled
          ...(enableHoverStyles ? {
            hoverBackgroundColor: hoverBackgroundColor || colors.map(color => color + 'CC'),
            hoverBorderColor: hoverBorderColor || borderColors?.[0] || colors[0],
            hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
          } : {})
        }]
      };
    }

    // Handle object with labels and datasets
    if (data.labels && data.datasets) {
      return {
        labels: data.labels,
        datasets: data.datasets.map((dataset, index) => {
          const datasetBorderColor = dataset.borderColor || 
            (borderColors 
              ? (Array.isArray(borderColors) ? borderColors[index % borderColors.length] : borderColors)
              : colors[index % colors.length]);

          return {
            ...dataset,
            backgroundColor: dataset.data?.map((_, i) => 
              selectedPoints.includes(`${index}-${i}`) ? selectionColor : 
              (Array.isArray(dataset.backgroundColor) ? dataset.backgroundColor[i] : colors[i % colors.length])
            ) || colors.slice(0, dataset.data.length),
            // Add pie chart slice cutout effect for selected items
            offset: dataset.data?.map((_, i) => 
              selectedPoints.includes(`${index}-${i}`) ? 10 : 0
            ) || [],
            borderColor: datasetBorderColor,
            borderWidth: dataset.borderWidth || borderWidth,
            // Add hover styles if enabled
            ...(enableHoverStyles ? {
              hoverBackgroundColor: hoverBackgroundColor || colors.map(color => color + 'CC'),
              hoverBorderColor: hoverBorderColor || datasetBorderColor,
              hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
            } : {})
          };
        })
      };
    }

    return { labels: [], datasets: [] };
  };

  const chartData = formatPieData();

  // Custom options for pie charts
  const pieOptions = {
    ...chartProps.chartOptions,
    plugins: {
      ...chartProps.chartOptions?.plugins,
      tooltip: {
        enabled: true,
        callbacks: showPiePercentages ? {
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
      datalabels: showPieLabels ? {
        display: true,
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
    scales: {} // Pie charts don't use scales
  };

  return <BaseChart 
    chartData={chartData} 
    chartType={chartType} 
    chartRef={chartRef} 
    {...chartProps} 
    chartOptions={pieOptions}
  />;
};