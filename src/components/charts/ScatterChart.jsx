'use client';

import React from 'react';
import { BaseChart } from './BaseChart';

export const ScatterChart = ({ 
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
  // Format data specifically for scatter charts
  const formatScatterData = () => {
    if (!data || data.length === 0) {
      return { datasets: [] };
    }

    // Handle simple array of numbers - convert to {x, y} format
    if (Array.isArray(data) && typeof data[0] === 'number') {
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

    // Handle array of arrays (multiple datasets)
    if (Array.isArray(data) && Array.isArray(data[0])) {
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
            // Add hover styles if enabled
            ...(enableHoverStyles ? {
              hoverBackgroundColor: hoverBackgroundColor || colors[datasetIndex % colors.length] + 'CC',
              hoverBorderColor: hoverBorderColor || datasetBorderColor,
              hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
              pointHoverRadius: 8,
            } : {})
          };
        })
      };
    }

    // Handle object with datasets already in scatter format
    if (data.datasets) {
      return {
        datasets: data.datasets.map((dataset, index) => {
          const datasetBorderColor = dataset.borderColor || 
            (borderColors 
              ? (Array.isArray(borderColors) ? borderColors[index % borderColors.length] : borderColors)
              : colors[index % colors.length]);

          return {
            ...dataset,
            backgroundColor: dataset.data?.map((_, i) =>
              selectedPoints.includes(`${index}-${i}`) ? selectionColor : (dataset.backgroundColor || colors[index % colors.length] + '80')
            ),
            borderColor: dataset.data?.map((_, i) =>
              selectedPoints.includes(`${index}-${i}`) ? selectionColor : datasetBorderColor
            ),
            pointRadius: dataset.data?.map((_, i) =>
              selectedPoints.includes(`${index}-${i}`) ? 8 : 5
            ),
            borderWidth: dataset.borderWidth || borderWidth,
            // Add hover styles if enabled
            ...(enableHoverStyles ? {
              hoverBackgroundColor: hoverBackgroundColor || colors[index % colors.length] + 'CC',
              hoverBorderColor: hoverBorderColor || datasetBorderColor,
              hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
              pointHoverRadius: 8,
            } : {})
          };
        })
      };
    }

    return { datasets: [] };
  };

  const chartData = formatScatterData();

  // Custom options for scatter charts
  const scatterOptions = {
    ...chartProps.chartOptions,
    scales: {
      ...chartProps.chartOptions?.scales,
      x: {
        ...chartProps.chartOptions?.scales?.x,
        type: 'linear',
        beginAtZero: true
      },
      y: {
        ...chartProps.chartOptions?.scales?.y,
        type: 'linear',
        beginAtZero: true
      }
    }
  };

  return <BaseChart 
    chartData={chartData} 
    chartType="scatter" 
    chartRef={chartRef} 
    {...chartProps}
    chartOptions={scatterOptions}
  />;
};