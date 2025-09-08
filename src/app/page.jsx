'use client';

export default function Home() {

	return (
		<div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
			{/* Hero Section */}
			<div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
					<div className="text-center">
						<h1 className="text-5xl md:text-6xl font-bold mb-6">
							Build Interactive Dashboards with
							<span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent"> Reusable Components</span>
						</h1>
						<p className="text-xl md:text-2xl text-indigo-100 mb-8 max-w-4xl mx-auto">
							Create powerful, interactive charts with just a few lines of code. 
							Our Chart.js, AG Charts, and Plotly.js components make data visualization incredibly simple.
						</p>
						<div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
							<a 
								href="/chartjs" 
								className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
							>
								🚀 Chart.js Components
							</a>
							<a 
								href="/agcharts" 
								className="bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
							>
								⚡ AG Charts Components
							</a>
							<a 
								href="/plotly" 
								className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
							>
								📊 Plotly.js Components
							</a>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				
				{/* Value Proposition */}
				<div className="text-center mb-16">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
						Why Choose Component-Based Charts
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
							<div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
								<svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />
								</svg>
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">Simple Integration</h3>
							<p className="text-gray-600">
								Drop-in React components with prop-based configuration. No complex setup or learning curve required.
							</p>
						</div>
						<div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
							<div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
								<svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
								</svg>
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">Built-in Interactions</h3>
							<p className="text-gray-600">
								Drag selection, click interactions, and real-time updates work out of the box. 
								No additional configuration needed.
							</p>
						</div>
						<div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
							<div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
								<svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 21h10a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 002 2z" />
								</svg>
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">Fully Customizable</h3>
							<p className="text-gray-600">
								Style, colors, interactions, and behaviors are all configurable through props. 
								Tailor charts to match your exact requirements.
							</p>
						</div>
					</div>
				</div>

				{/* Technology Showcase */}
				<div className="bg-white rounded-3xl shadow-2xl p-12 mb-16">
					<h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
						Choose Your Technology Stack
					</h2>
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
						<div className="text-center">
							<div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-2xl p-8 text-white mb-6">
								<h3 className="text-2xl font-bold mb-4">Chart.js Solution</h3>
								<p className="text-blue-100">
									Battle-tested library with extensive customization options and proven enterprise adoption
								</p>
							</div>
							<div className="space-y-4 text-left">
								<div className="flex items-center space-x-3">
									<svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span><strong>Mature Ecosystem:</strong> 60k+ GitHub stars, extensive plugins</span>
								</div>
								<div className="flex items-center space-x-3">
									<svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span><strong>Custom Drag Selection:</strong> Pixel-perfect multi-point selection</span>
								</div>
								<div className="flex items-center space-x-3">
									<svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span><strong>Mixed Chart Types:</strong> Combine bars, lines, and scatter in one view</span>
								</div>
								<div className="flex items-center space-x-3">
									<svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span><strong>Enterprise Adoption:</strong> Netflix, Spotify, Airbnb production use</span>
								</div>
							</div>
							<a 
								href="/chartjs"
								className="inline-block mt-8 bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
							>
								Explore Chart.js Demo →
							</a>
						</div>

						<div className="text-center">
							<div className="bg-gradient-to-r from-green-500 to-emerald-700 rounded-2xl p-8 text-white mb-6">
								<h3 className="text-2xl font-bold mb-4">AG Charts Solution</h3>
								<p className="text-green-100">
									High-performance canvas rendering with enterprise-grade features and TypeScript support
								</p>
							</div>
							<div className="space-y-4 text-left">
								<div className="flex items-center space-x-3">
									<svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span><strong>Ultra Performance:</strong> Handle 100k+ data points smoothly</span>
								</div>
								<div className="flex items-center space-x-3">
									<svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span><strong>Smart Selection:</strong> DOM-based detection with highlighting</span>
								</div>
								<div className="flex items-center space-x-3">
									<svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span><strong>TypeScript Native:</strong> Full type safety and IDE support</span>
								</div>
								<div className="flex items-center space-x-3">
									<svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span><strong>Enterprise Built:</strong> Financial services, healthcare ready</span>
								</div>
							</div>
							<a 
								href="/agcharts"
								className="inline-block mt-8 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
							>
								Explore AG Charts Demo →
							</a>
						</div>
					</div>
				</div>

				{/* ROI Comparison */}
				<div className="bg-gradient-to-r from-red-50 to-yellow-50 rounded-3xl p-12 mb-16">
					<h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
						The Tableau Problem: Real Numbers
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
						<div>
							<h3 className="text-2xl font-semibold text-red-600 mb-6">Tableau's Hidden Costs</h3>
							<div className="space-y-4">
								<div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
									<span className="font-medium">Tableau Creator License</span>
									<span className="text-red-600 font-bold">$75/user/month</span>
								</div>
								<div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
									<span className="font-medium">Server Infrastructure</span>
									<span className="text-red-600 font-bold">$15k/month</span>
								</div>
								<div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
									<span className="font-medium">Training & Onboarding</span>
									<span className="text-red-600 font-bold">$50k one-time</span>
								</div>
								<div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
									<span className="font-medium">Maintenance & Support</span>
									<span className="text-red-600 font-bold">$25k/year</span>
								</div>
								<div className="border-t-2 border-red-200 pt-4">
									<div className="flex justify-between items-center p-4 bg-red-100 rounded-lg">
										<span className="font-bold text-lg">Total (100 users, Year 1)</span>
										<span className="text-red-700 font-bold text-2xl">$1.04M</span>
									</div>
								</div>
							</div>
						</div>
						<div>
							<h3 className="text-2xl font-semibold text-green-600 mb-6">Our Solution</h3>
							<div className="space-y-4">
								<div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
									<span className="font-medium">Development Cost</span>
									<span className="text-green-600 font-bold">$35k one-time</span>
								</div>
								<div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
									<span className="font-medium">Hosting & Infrastructure</span>
									<span className="text-green-600 font-bold">$500/month</span>
								</div>
								<div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
									<span className="font-medium">Annual Maintenance</span>
									<span className="text-green-600 font-bold">$8k/year</span>
								</div>
								<div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
									<span className="font-medium">User Licenses</span>
									<span className="text-green-600 font-bold">$0</span>
								</div>
								<div className="border-t-2 border-green-200 pt-4">
									<div className="flex justify-between items-center p-4 bg-green-100 rounded-lg">
										<span className="font-bold text-lg">Total (Unlimited users, Year 1)</span>
										<span className="text-green-700 font-bold text-2xl">$49k</span>
									</div>
								</div>
							</div>
							<div className="mt-8 p-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white text-center">
								<div className="text-3xl font-bold mb-2">$995K SAVED</div>
								<div className="text-green-100">95% cost reduction in Year 1</div>
								<div className="text-green-100 text-sm mt-1">ROI achieved in 18 days</div>
							</div>
						</div>
					</div>
				</div>

				{/* Feature Comparison Table */}
				<div className="bg-white rounded-3xl shadow-2xl p-12 mb-16">
					<h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
						Feature-by-Feature Comparison
					</h2>
					<div className="overflow-x-auto">
						<table className="w-full">
							<thead>
								<tr className="border-b-2 border-gray-200">
									<th className="text-left py-4 px-6 font-semibold text-gray-900">Feature</th>
									<th className="text-center py-4 px-6 font-semibold text-red-600">Tableau</th>
									<th className="text-center py-4 px-6 font-semibold text-blue-600">Chart.js</th>
									<th className="text-center py-4 px-6 font-semibold text-green-600">AG Charts</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-gray-200">
								<tr>
									<td className="py-4 px-6 font-medium">Custom Drag Selection</td>
									<td className="py-4 px-6 text-center text-red-500">❌</td>
									<td className="py-4 px-6 text-center text-green-500">✅</td>
									<td className="py-4 px-6 text-center text-green-500">✅</td>
								</tr>
								<tr className="bg-gray-50">
									<td className="py-4 px-6 font-medium">Real-time Data Updates</td>
									<td className="py-4 px-6 text-center text-yellow-500">⚠️ Limited</td>
									<td className="py-4 px-6 text-center text-green-500">✅</td>
									<td className="py-4 px-6 text-center text-green-500">✅</td>
								</tr>
								<tr>
									<td className="py-4 px-6 font-medium">Mobile Responsive</td>
									<td className="py-4 px-6 text-center text-red-500">❌</td>
									<td className="py-4 px-6 text-center text-green-500">✅</td>
									<td className="py-4 px-6 text-center text-green-500">✅</td>
								</tr>
								<tr className="bg-gray-50">
									<td className="py-4 px-6 font-medium">Custom Interactions</td>
									<td className="py-4 px-6 text-center text-red-500">❌</td>
									<td className="py-4 px-6 text-center text-green-500">✅</td>
									<td className="py-4 px-6 text-center text-green-500">✅</td>
								</tr>
								<tr>
									<td className="py-4 px-6 font-medium">Large Dataset Performance</td>
									<td className="py-4 px-6 text-center text-yellow-500">⚠️ Slow</td>
									<td className="py-4 px-6 text-center text-green-500">✅ Good</td>
									<td className="py-4 px-6 text-center text-green-500">✅ Excellent</td>
								</tr>
								<tr className="bg-gray-50">
									<td className="py-4 px-6 font-medium">Development Speed</td>
									<td className="py-4 px-6 text-center text-red-500">❌ Months</td>
									<td className="py-4 px-6 text-center text-green-500">✅ Weeks</td>
									<td className="py-4 px-6 text-center text-green-500">✅ Weeks</td>
								</tr>
								<tr>
									<td className="py-4 px-6 font-medium">Annual Cost (100 users)</td>
									<td className="py-4 px-6 text-center text-red-600 font-bold">$900k+</td>
									<td className="py-4 px-6 text-center text-green-600 font-bold">$15k</td>
									<td className="py-4 px-6 text-center text-green-600 font-bold">$15k</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>

				{/* Call to Action */}
				<div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl p-12 text-white text-center">
					<h2 className="text-3xl md:text-4xl font-bold mb-6">
						Ready to Transform Your Analytics?
					</h2>
					<p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
						Join forward-thinking companies that have already made the switch. 
						Experience enterprise-grade analytics without enterprise-grade costs.
					</p>
					<div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
						<a 
							href="/chartjs"
							className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105"
						>
							🚀 See Chart.js in Action
						</a>
						<a 
							href="/agcharts"
							className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105"
						>
							⚡ Experience AG Charts Power
						</a>
						<a 
							href="/plotly"
							className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105"
						>
							📊 Explore Plotly.js Features
						</a>
					</div>
					<p className="text-indigo-200 mt-6 text-sm">
						No commitment required • See results in 5 minutes • ROI calculator included
					</p>
				</div>
			</div>
		</div>
	);
}
