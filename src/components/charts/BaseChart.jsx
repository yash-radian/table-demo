'use client';

import React from 'react';

// Base chart component with common functionality
import { Chart as ReactChart } from 'react-chartjs-2';

export const BaseChart = ({ 
  chartRef, 
  chartData, 
  chartOptions, 
  chartType, 
  handleMouseDown, 
  enableSelection, 
  isDragging, 
  dragStart, 
  dragEnd,
  height,
  width 
}) => {
  
  return (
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
  );
};