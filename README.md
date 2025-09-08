# Chart.js Analytics Dashboard

An interactive and comprehensive analytics dashboard built with Chart.js, Next.js 14, and React. Features drag & drop selection, live code editing, and multiple chart types including a proper horizontal Gantt chart.

## 🚀 Live Demo

Visit the live application: [Chart.js Analytics Dashboard](https://your-domain.com)

## ✨ Features

### 📊 **Chart Types**
- ✅ **Bar Charts** - Vertical and horizontal bar charts with custom colors
- ✅ **Line Charts** - Single and multi-dataset line charts with markers
- ✅ **Pie Charts** - Interactive pie charts with percentages and labels
- ✅ **Doughnut Charts** - Ring charts with custom cutouts and labels
- ✅ **Scatter Plots** - X/Y coordinate plotting for correlation analysis
- ✅ **Area Charts** - Filled area charts for trend visualization
- ✅ **Mixed Charts** - Combine different chart types in one visualization
- ✅ **Gantt Charts** - Horizontal timeline charts for project management

### 🎯 **Interactive Features**
- ✅ **Drag & Drop Selection** - Select data points by clicking or dragging
- ✅ **Independent Chart State** - Each chart maintains its own selection
- ✅ **Live Code Editor** - Real-time chart editing with instant preview
- ✅ **Custom Tooltips** - Rich tooltips with additional data (calories, ratings, etc.)
- ✅ **Hover Effects** - Optional customizable hover styles
- ✅ **Point Value Display** - Show values only on pie/doughnut charts with percentages

### 🎨 **Customization**
- ✅ **Custom Colors** - Configurable chart and selection colors
- ✅ **Responsive Design** - Works perfectly on all screen sizes
- ✅ **Theme Support** - Easy styling with Tailwind CSS
- ✅ **Export Ready** - Clean data structures for export functionality

## 🛠 Tech Stack

- **Next.js 14** - React framework with App Router and Turbopack
- **Chart.js 4.5** - Powerful charting library
- **React Chart.js 2** - React wrapper for Chart.js
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Date-fns** - Date manipulation and formatting
- **Heroicons** - Beautiful SVG icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yash-radian/table-demo.git
   cd table-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Available Routes

- **`/`** - Home page with navigation to different chart demos
- **`/chartjs`** - Main Chart.js Analytics Dashboard
- **`/agcharts`** - AG Charts comparison demo
- **`/plotly`** - Plotly.js comparison demo

## 🎯 Chart.js Dashboard Features

### **1. Bar Chart**
```javascript
<Chart
  chartType="bar"
  data={salesData}
  enableSelection={true}
  selectionColor="#DC2626"
  enableHoverStyles={true}
/>
```

### **2. Gantt Chart (Horizontal Timeline)**
```javascript
<Chart
  chartType="bar"
  data={ganttData}
  title="Gantt Chart Timeline"
  enableSelection={true}
  enableHoverStyles={true}
/>
```

### **3. Interactive Pie Chart**
```javascript
<Chart
  chartType="pie"
  data={customerData}
  enableSelection={true}
  showPieLabels={true}
  showPiePercentages={true}
/>
```

### **4. Custom Tooltips**
```javascript
<Chart
  chartType="bar"
  data={foodData}
  customTooltip={{
    title: (context) => `🍽️ ${context[0]?.label}`,
    label: (context) => `💰 Price: $${context.parsed.toFixed(2)}`,
    afterLabel: (context, tooltipData) => [
      `🔥 Calories: ${tooltipData[context.label].calories}`,
      `⭐ Rating: ${tooltipData[context.label].rating}/5`
    ]
  }}
  tooltipData={additionalData}
/>
```

## 🎨 Chart Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `chartType` | `string` | `'line'` | Chart type: bar, line, pie, doughnut, scatter, area |
| `data` | `array\|object` | `[]` | Chart data |
| `xlabel` | `string` | `''` | X-axis label |
| `ylabel` | `string` | `''` | Y-axis label |
| `colors` | `array` | Default palette | Custom color array |
| `enableSelection` | `boolean` | `false` | Enable point selection |
| `selectedPoints` | `array` | `[]` | External selection state |
| `onSelectionChange` | `function` | `undefined` | Selection change callback |
| `selectionColor` | `string` | `'#FF0000'` | Selected point color |
| `enableHoverStyles` | `boolean` | `false` | Enable hover effects |
| `hoverBackgroundColor` | `string` | `null` | Custom hover background |
| `hoverBorderColor` | `string` | `null` | Custom hover border |
| `customTooltip` | `object` | `null` | Custom tooltip configuration |
| `showPieLabels` | `boolean` | `true` | Show labels on pie charts |
| `showPiePercentages` | `boolean` | `true` | Show percentages on pie charts |

## 🔧 Advanced Usage

### **Selection Management**
Each chart maintains independent selection state:

```javascript
const [barSelection, setBarSelection] = useState([]);
const [pieSelection, setPieSelection] = useState([]);

<Chart
  data={barData}
  selectedPoints={barSelection}
  onSelectionChange={setBarSelection}
/>

<Chart
  chartType="pie"
  data={pieData}
  selectedPoints={pieSelection}
  onSelectionChange={setPieSelection}
/>
```

### **Live Code Editor**
The LiveCodeEditor component allows real-time chart editing:

```javascript
<LiveCodeEditor
  title="Interactive Bar Chart"
  initialData={chartData}
  selectedPoints={selection}
  onSelectionChange={setSelection}
  initialCode={`
    const data = { labels: [...], datasets: [...] };
    <Chart chartType="bar" data={data} enableSelection={true} />
  `}
/>
```

### **Gantt Chart Timeline**
Create project timelines with stacked horizontal bars:

```javascript
const ganttData = {
  labels: ['Planning', 'Design', 'Development', 'Testing', 'Deployment'],
  datasets: [{
    label: 'Lead Time',
    data: [0, 4, 9, 19, 24], // Start delays
    backgroundColor: 'transparent',
  }, {
    label: 'Task Duration', 
    data: [7, 8, 16, 9, 6], // Task durations
    backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'],
  }]
};
```

## 🎯 Business Use Cases

### **Sales Analytics**
- Revenue tracking across quarters
- Regional performance comparison
- Product category analysis

### **Project Management**
- Gantt chart timelines
- Task dependency visualization
- Resource allocation tracking

### **Customer Analytics**
- Segment distribution (pie charts)
- Behavior correlation (scatter plots)
- Trend analysis (line charts)

### **Financial Reporting**
- Budget vs actual (mixed charts)
- Cost breakdown (doughnut charts)
- Performance metrics (area charts)

## 🚢 Deployment

### **Vercel (Recommended)**
```bash
npm run build
vercel --prod
```

### **Docker**
```bash
docker build -t chart-dashboard .
docker run -p 3000:3000 chart-dashboard
```

### **Traditional Hosting**
```bash
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Chart.js](https://www.chartjs.org/) - Amazing charting library
- [React Chart.js 2](https://react-chartjs-2.js.org/) - React wrapper
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Heroicons](https://heroicons.com/) - Beautiful icons

## 📞 Support

For questions or support, please open an issue on GitHub or contact [your-email@domain.com].

---

Built with ❤️ by [Yash Jobalia](https://github.com/yash-radian)