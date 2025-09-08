'use client';

import React from 'react';
import { BaseChart } from './BaseChart';

export const BarChart = ({ 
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
  ...chartProps 
}) => {
  // Format data specifically for bar charts
  const formatBarData = () => {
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
            selectedPoints.includes(`0-${i}`) ? selectionColor : colors[0] + '80'
          ),
          borderColor: borderColors?.[0] || colors[0],
          borderWidth: borderWidth,
          // Add hover styles if enabled
          ...(enableHoverStyles ? {
            hoverBackgroundColor: hoverBackgroundColor || colors[0] + 'CC',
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
              selectedPoints.includes(`${index}-${i}`) ? selectionColor : (dataset.backgroundColor || colors[index % colors.length])
            ),
            borderColor: dataset.data?.map((_, i) =>
              selectedPoints.includes(`${index}-${i}`) ? selectionColor : datasetBorderColor
            ),
            borderWidth: dataset.borderWidth || borderWidth,
            // Add hover styles if enabled
            ...(enableHoverStyles ? {
              hoverBackgroundColor: hoverBackgroundColor || colors[index % colors.length] + 'CC',
              hoverBorderColor: hoverBorderColor || datasetBorderColor,
              hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
            } : {})
          };
        })
      };
    }

    return { labels: [], datasets: [] };
  };

  const chartData = formatBarData();

  return <BaseChart chartData={chartData} chartType="bar" chartRef={chartRef} {...chartProps} />;
};