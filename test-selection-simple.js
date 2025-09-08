/**
 * Comprehensive test for AG Charts drag selection
 * Run this in browser console: copy(this script) then paste in console
 */

console.log('🧪 Starting comprehensive AG Charts drag selection test');

// Wait for page to be ready
setTimeout(() => {
  console.log('🔍 Looking for AG chart containers...');
  
  const agChartContainers = document.querySelectorAll('.ag-chart-container');
  console.log(`Found ${agChartContainers.length} AG chart containers`);
  
  if (agChartContainers.length === 0) {
    console.error('❌ No AG chart containers found!');
    return;
  }

  // Test the first chart
  const firstChart = agChartContainers[0];
  const chartDiv = firstChart.querySelector('div[style*="position: relative"]');
  
  if (!chartDiv) {
    console.error('❌ No chart div found!');
    return;
  }
  
  console.log('✅ Found chart div, testing drag selection...');
  
  // Get chart bounds
  const rect = chartDiv.getBoundingClientRect();
  console.log('Chart bounds:', rect);
  
  // Define selection area (left quarter of chart)
  const startX = rect.left + rect.width * 0.2;
  const startY = rect.top + rect.height * 0.3;
  const endX = rect.left + rect.width * 0.6;
  const endY = rect.top + rect.height * 0.7;
  
  console.log(`Selection area: (${startX}, ${startY}) to (${endX}, ${endY})`);
  
  // Create and dispatch mouse events
  console.log('🖱️  Dispatching mousedown...');
  chartDiv.dispatchEvent(new MouseEvent('mousedown', {
    clientX: startX,
    clientY: startY,
    button: 0,
    bubbles: true
  }));
  
  setTimeout(() => {
    console.log('🖱️  Dispatching mousemove...');
    document.dispatchEvent(new MouseEvent('mousemove', {
      clientX: endX,
      clientY: endY,
      bubbles: true
    }));
    
    setTimeout(() => {
      console.log('🖱️  Dispatching mouseup...');
      document.dispatchEvent(new MouseEvent('mouseup', {
        clientX: endX,
        clientY: endY,
        button: 0,
        bubbles: true
      }));
      
      setTimeout(() => {
        // Check results
        console.log('📊 Checking selection results...');
        
        // Look for selection indicators
        const selectionSpans = document.querySelectorAll('span');
        let selectionFound = false;
        
        selectionSpans.forEach(span => {
          if (span.textContent && span.textContent.includes('Selected:')) {
            selectionFound = true;
            console.log('✅ Found selection indicator:', span.textContent);
          }
        });
        
        // Look for selection rectangles during drag
        const selectionRects = document.querySelectorAll('.absolute.border-2.border-blue-500');
        console.log(`Found ${selectionRects.length} selection rectangles`);
        
        // Look for clear selection buttons
        const clearButtons = document.querySelectorAll('button');
        let clearButtonFound = false;
        clearButtons.forEach(btn => {
          if (btn.textContent && btn.textContent.includes('Clear Selection')) {
            clearButtonFound = true;
            console.log('✅ Found clear selection button');
          }
        });
        
        // Final result
        if (selectionFound || clearButtonFound) {
          console.log('🎉 SUCCESS: Drag selection is working!');
          console.log('📈 Test completed successfully');
        } else {
          console.log('⚠️  WARNING: No clear signs of selection detected');
          console.log('Check console logs for selection debugging info');
        }
        
      }, 500);
    }, 200);
  }, 100);
  
}, 1000);