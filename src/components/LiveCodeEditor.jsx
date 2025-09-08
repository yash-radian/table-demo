'use client';

import { useState, useEffect, useCallback } from 'react';
import Chart from '@/components/Chart';

export function LiveCodeEditor({
	initialCode,
	initialData,
	title = "Live Code Editor",
	description = "Edit the code and see changes instantly",
	selectedPoints = [], // External selection state
	onSelectionChange, // Selection change handler
	onClearSelection // Clear selection handler
})
{
	const [code, setCode] = useState(initialCode);
	const [chartProps, setChartProps] = useState(null);
	const [error, setError] = useState(null);
	// Selected data is now handled externally

	// Parse the code and extract chart props
	const parseCode = useCallback((codeString) =>
	{
		try
		{
			// Clean up the code string and extract the data and Chart component props
			const lines = codeString.split('\n');

			let dataDeclaration = '';
			let chartJSX = '';
			let insideData = false;
			let insideChart = false;
			let braceCount = 0;

			// Parse line by line to extract data and Chart props
			for (let line of lines)
			{
				const trimmedLine = line.trim();

				// Skip empty lines and comments
				if (!trimmedLine || trimmedLine.startsWith('//')) continue;

				// Detect start of data declaration
				if (trimmedLine.includes('const ') && (trimmedLine.includes('Data') || trimmedLine.includes('data')))
				{
					insideData = true;
					dataDeclaration += line + '\n';
					// Count braces to know when data declaration ends
					braceCount += (line.match(/\{/g) || []).length;
					braceCount -= (line.match(/\}/g) || []).length;
					continue;
				}

				// Continue collecting data declaration
				if (insideData)
				{
					dataDeclaration += line + '\n';
					braceCount += (line.match(/\{/g) || []).length;
					braceCount -= (line.match(/\}/g) || []).length;
					if (braceCount === 0)
					{
						insideData = false;
					}
					continue;
				}

				// Detect Chart component
				if (trimmedLine.includes('<Chart'))
				{
					insideChart = true;
				}

				if (insideChart)
				{
					chartJSX += line + '\n';
					if (trimmedLine.includes('/>') || trimmedLine.includes('</Chart>'))
					{
						insideChart = false;
						break;
					}
				}
			}

			// Execute the data declaration to get actual data
			let parsedData = initialData;
			if (dataDeclaration)
			{
				try
				{
					// Create a safe execution context
					const dataFunc = new Function(`
						${dataDeclaration}
						// Return the last declared variable that looks like data
						const vars = [${dataDeclaration.match(/const\s+(\w*[Dd]ata\w*)/g)?.map(match =>
						match.replace('const ', '')).join(', ') || 'null'}];
						return vars.find(v => v !== null) || null;
					`);
					const result = dataFunc();
					if (result)
					{
						parsedData = result;
					}
				} catch (e)
				{
					console.warn('Could not parse data:', e);
				}
			}

			// Parse Chart component props
			const props = {
				data: parsedData,
				enableSelection: true,
				selectedPoints: selectedPoints,
				onSelectionChange: (selectedData) => {
					if (onSelectionChange) {
						// Extract just the point IDs for external state management
						const pointIds = selectedData.map(item => `${item.datasetIndex}-${item.pointIndex}`);
						onSelectionChange(pointIds);
					}
				},
				onClearSelection: onClearSelection,
				height: 350,
			};

			// Extract props from JSX
			if (chartJSX)
			{
				// Extract individual props
				const propMatches = chartJSX.match(/(\w+)=\{([^}]+)\}/g) || [];
				propMatches.forEach(match =>
				{
					const [, propName, propValue] = match.match(/(\w+)=\{([^}]+)\}/);
					try
					{
						if (propValue.startsWith('"') || propValue.startsWith("'"))
						{
							props[propName] = propValue.slice(1, -1);
						} else if (propValue === 'true' || propValue === 'false')
						{
							props[propName] = propValue === 'true';
						} else if (!isNaN(propValue))
						{
							props[propName] = Number(propValue);
						} else if (propValue.startsWith('[') && propValue.endsWith(']'))
						{
							// Parse arrays
							props[propName] = JSON.parse(propValue);
						} else
						{
							// Try to evaluate as JavaScript
							const evalFunc = new Function(`return ${propValue}`);
							props[propName] = evalFunc();
						}
					} catch (e)
					{
						console.warn(`Could not parse prop ${propName}:`, e);
					}
				});

				// Extract string props
				const stringPropMatches = chartJSX.match(/(\w+)="([^"]+)"/g) || [];
				stringPropMatches.forEach(match =>
				{
					const [, propName, propValue] = match.match(/(\w+)="([^"]+)"/);
					props[propName] = propValue;
				});
			}

			return props;
		} catch (error)
		{
			console.error('Parse error:', error);
			setError(`Parse Error: ${error.message}`);
			return null;
		}
	}, [initialData, selectedPoints, onSelectionChange, onClearSelection]);

	// Update chart when code changes
	useEffect(() =>
	{
		const props = parseCode(code);
		if (props)
		{
			setChartProps(props);
			setError(null);
		}
	}, [code, parseCode, selectedPoints]);

	// Initialize with initial code
	useEffect(() =>
	{
		if (initialCode)
		{
			const props = parseCode(initialCode);
			if (props)
			{
				setChartProps(props);
			}
		}
	}, [initialCode, parseCode, selectedPoints]);

	const handleCodeChange = (e) =>
	{
		setCode(e.target.value);
	};

	const resetCode = () =>
	{
		setCode(initialCode);
	};

	return (
		<div className="bg-white rounded-xl shadow-lg border border-gray-200">
			<div className="grid grid-cols-1 lg:grid-cols-2">
				{/* Code Editor Section */}
				<div className="p-6 bg-gray-50 border-r border-gray-200">
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-xl font-semibold text-gray-900">{title}</h3>
						<button
							onClick={resetCode}
							className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 rounded transition-colors"
						>
							Reset
						</button>
					</div>

					{error && (
						<div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
							{error}
						</div>
					)}

					<div className="mb-4">
						<textarea
							value={code}
							onChange={handleCodeChange}
							className="w-full h-80 p-4 bg-gray-900 text-gray-100 font-mono text-sm rounded-lg border border-gray-300 resize-none overflow-auto"
							style={{
								fontFamily: "'Fira Code', 'Consolas', 'Monaco', 'Courier New', monospace",
								lineHeight: '1.5',
								tabSize: 2,
							}}
							spellCheck={false}
							placeholder="Edit the code here..."
						/>
					</div>
				</div>

				{/* Chart Preview Section */}
				<div className="p-6">
					<div className="flex items-center justify-between mb-4">
						<h4 className="text-lg font-medium text-gray-900">Live Preview</h4>
						<span className="text-sm text-green-600 flex items-center">
							<svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
								<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
							</svg>
							Live Update
						</span>
					</div>

					{chartProps ? (
						<Chart {...chartProps} />
					) : (
						<div className="h-80 flex items-center justify-center bg-gray-100 rounded-lg">
							<div className="text-center">
								<svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 00-2-2m0 0V5a2 2 0 012-2h2a2 2 0 00-2-2m0 0V9a2 2 0 012-2h2a2 2 0 00-2-2" />
								</svg>
								<p className="text-gray-500">Edit code to see chart preview</p>
							</div>
						</div>
					)}

					{/* Selection is now managed externally at page level */}
				</div>
			</div>
		</div>
	);
}

export default LiveCodeEditor;