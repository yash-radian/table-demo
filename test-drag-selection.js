/**
 * Test script to verify AG Charts drag selection functionality
 * Run this in the browser console when the page is loaded
 */

function testDragSelection() {
  console.log('🧪 Testing AG Charts drag selection functionality...');
  
  // Find all AG chart containers
  const agChartContainers = document.querySelectorAll('.ag-chart-container');
  console.log(`Found ${agChartContainers.length} AG chart containers`);
  
  if (agChartContainers.length === 0) {
    console.error('❌ No AG chart containers found');
    return;
  }
  
  // Test on the first AG chart
  const firstChart = agChartContainers[0];
  const chartDiv = firstChart.querySelector('div[style*="position: relative"]');
  
  if (!chartDiv) {
    console.error('❌ Chart div not found');
    return;
  }
  
  console.log('✅ Found chart div, simulating drag selection...');
  
  // Create mouse events for drag selection
  const rect = chartDiv.getBoundingClientRect();
  const startX = rect.left + 50;
  const startY = rect.top + 50;
  const endX = rect.left + 150;
  const endY = rect.top + 150;
  
  // Mouse down event
  const mouseDown = new MouseEvent('mousedown', {
    clientX: startX,
    clientY: startY,
    button: 0,
    bubbles: true
  });
  
  // Mouse move event
  const mouseMove = new MouseEvent('mousemove', {
    clientX: endX,
    clientY: endY,
    bubbles: true
  });
  
  // Mouse up event
  const mouseUp = new MouseEvent('mouseup', {
    clientX: endX,
    clientY: endY,
    button: 0,
    bubbles: true
  });
  
  console.log('Dispatching mousedown event...');
  chartDiv.dispatchEvent(mouseDown);
  
  // Wait a bit then dispatch mouse move
  setTimeout(() => {
    console.log('Dispatching mousemove event...');
    document.dispatchEvent(mouseMove);
    
    // Wait a bit more then dispatch mouse up
    setTimeout(() => {
      console.log('Dispatching mouseup event...');
      document.dispatchEvent(mouseUp);
      
      // Check if selection rectangle appeared during drag
      setTimeout(() => {
        const selectionRects = document.querySelectorAll('.absolute.border-2.border-blue-500');
        console.log(`Found ${selectionRects.length} selection rectangles`);
        
        // Check if any points are selected
        const selectedSpans = document.querySelectorAll('span:contains("Selected:")');
        console.log('Selection indicators found:', selectedSpans.length);
        
        if (selectionRects.length > 0 || selectedSpans.length > 0) {
          console.log('✅ Drag selection appears to be working!');
        } else {
          console.log('⚠️ Drag selection may not be working as expected');
        }
        
        console.log('🧪 Test completed');
      }, 100);
    }, 50);
  }, 50);
}

// Auto-run test when script is loaded
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', testDragSelection);
  } else {
    testDragSelection();
  }
}