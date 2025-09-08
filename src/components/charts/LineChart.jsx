'use client';

import React from 'react';
import { BaseChart } from './BaseChart';

export const LineChart = ({ 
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
  // Format data specifically for line charts
  const formatLineData = () => {
    if (!data || data.length === 0) {
      return { labels: [], datasets: [] };
    }

    // Handle simple array of numbers
    if (Array.isArray(data) && typeof data[0] === 'number') {
      const singleBorderColor = borderColors 
        ? (Array.isArray(borderColors) ? borderColors[0] : borderColors)
        : colors[0];

      return {
        labels: data.map((_, index) => `Item ${index + 1}`),
        datasets: [{
          label: title || 'Dataset 1',
          data: data,
          backgroundColor: colors[0] + '20',
          borderColor: singleBorderColor,
          borderWidth: borderWidth,
          fill: false,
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
            hoverBackgroundColor: hoverBackgroundColor || colors[0] + 'CC',
            hoverBorderColor: hoverBorderColor || singleBorderColor,
            hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
            pointHoverRadius: 6,
          } : {})
        }]
      };
    }

    // Handle array of arrays (multiple datasets)
    if (Array.isArray(data) && Array.isArray(data[0])) {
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
            backgroundColor: colors[datasetIndex % colors.length] + '20',
            borderColor: datasetBorderColor,
            borderWidth: borderWidth,
            fill: false,
            pointBackgroundColor: dataArray.map((_, i) =>
              selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : colors[datasetIndex % colors.length]
            ),
            pointBorderColor: dataArray.map((_, i) =>
              selectedPoints.includes(`${datasetIndex}-${i}`) ? selectionColor : datasetBorderColor
            ),
            pointRadius: dataArray.map((_, i) =>
              selectedPoints.includes(`${datasetIndex}-${i}`) ? 8 : 4
            ),
            // Add hover styles if enabled
            ...(enableHoverStyles ? {
              hoverBackgroundColor: hoverBackgroundColor || colors[datasetIndex % colors.length] + 'CC',
              hoverBorderColor: hoverBorderColor || datasetBorderColor,
              hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
              pointHoverRadius: 6,
            } : {})
          };
        })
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
            backgroundColor: dataset.backgroundColor || colors[index % colors.length] + '20',
            borderColor: datasetBorderColor,
            borderWidth: dataset.borderWidth || borderWidth,
            fill: dataset.fill !== undefined ? dataset.fill : false,
            pointBackgroundColor: dataset.data?.map((_, i) =>
              selectedPoints.includes(`${index}-${i}`) ? selectionColor : colors[index % colors.length]
            ),
            pointBorderColor: dataset.data?.map((_, i) =>
              selectedPoints.includes(`${index}-${i}`) ? selectionColor : datasetBorderColor
            ),
            pointRadius: dataset.data?.map((_, i) =>
              selectedPoints.includes(`${index}-${i}`) ? 8 : 4
            ),
            // Add hover styles if enabled
            ...(enableHoverStyles ? {
              hoverBackgroundColor: hoverBackgroundColor || colors[index % colors.length] + 'CC',
              hoverBorderColor: hoverBorderColor || datasetBorderColor,
              hoverBorderWidth: hoverBorderWidth || borderWidth + 1,
              pointHoverRadius: 6,
            } : {})
          };
        })
      };
    }

    return { labels: [], datasets: [] };
  };

  const chartData = formatLineData();

  return <BaseChart chartData={chartData} chartType="line" chartRef={chartRef} {...chartProps} />;
};