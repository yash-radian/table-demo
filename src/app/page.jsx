'use client';

import Link from 'next/link';

export default function Home()
{
	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
			<div className="max-w-6xl mx-auto">
				{/* Header */}
				<div className="text-center mb-12">
					<h1 className="text-5xl font-bold text-gray-800 mb-4">
						Charts Demo App
					</h1>
					<p className="text-xl text-gray-600 max-w-2xl mx-auto">
						Explore different charting libraries and their performance characteristics.
						Choose from ChartJS implementations or test performance benchmarks.
					</p>
				</div>

				{/* Navigation Cards */}
				<div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
					{/* ChartJS Demo Card */}
					<Link href="/chartjs" className="group">
						<div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-200 hover:border-blue-300 transform hover:-translate-y-1">
							<div className="flex items-center mb-6">
								<div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
									<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
									</svg>
								</div>
								<h2 className="text-2xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
									ChartJS Demo
								</h2>
							</div>
							<p className="text-gray-600 mb-6 leading-relaxed">
								Interactive charts built with Chart.js featuring data selection, live code editing,
								and various chart types including bar, line, pie, scatter, and more.
							</p>
							<div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700">
								<span>Explore Charts</span>
								<svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
								</svg>
							</div>
						</div>
					</Link>

					{/* Performance Testing Card */}
					<Link href="/performance" className="group">
						<div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-200 hover:border-green-300 transform hover:-translate-y-1">
							<div className="flex items-center mb-6">
								<div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
									<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
									</svg>
								</div>
								<h2 className="text-2xl font-semibold text-gray-800 group-hover:text-green-600 transition-colors">
									Performance Testing
								</h2>
							</div>
							<p className="text-gray-600 mb-6 leading-relaxed">
								Comprehensive performance benchmarks with massive datasets, real-time filtering,
								and performance metrics to test chart rendering capabilities.
							</p>
							<div className="flex items-center text-green-600 font-medium group-hover:text-green-700">
								<span>Test Performance</span>
								<svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
								</svg>
							</div>
						</div>
					</Link>
				</div>

				{/* Additional Information */}
				<div className="mt-16 text-center">
					<div className="bg-white rounded-lg shadow-md p-6 max-w-3xl mx-auto border border-gray-200">
						<h3 className="text-lg font-semibold text-gray-800 mb-3">Features Overview</h3>
						<div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
							<div className="flex items-center">
								<div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
								<span>Interactive Data Selection</span>
							</div>
							<div className="flex items-center">
								<div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
								<span>Live Code Editing</span>
							</div>
							<div className="flex items-center">
								<div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
								<span>Performance Benchmarks</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
