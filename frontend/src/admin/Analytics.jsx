import { useState } from 'react';
import { Link } from 'react-router-dom';

const Analytics = () => {
  const [severityText, setSeverityText] = useState('');
  const [predictionResult, setPredictionResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSeverityPrediction = async () => {
    if (!severityText.trim()) return;

    setLoading(true);
    // Placeholder for future API call
    setTimeout(() => {
      // Simulate prediction
      const mockScore = Math.random();
      setPredictionResult({
        score: mockScore,
        severity: mockScore > 0.7 ? 'High' : mockScore > 0.4 ? 'Medium' : 'Low',
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <Link
            to="/admin/dashboard"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Heatmap Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Incident Heatmap
          </h2>
          <div className="bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
            <p className="mt-4 text-gray-600">
              Heatmap visualization will be displayed here
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Integration coming soon with geolocation data
            </p>
          </div>
        </div>

        {/* Trend Graph Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Incident Trends
          </h2>
          <div className="bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
              />
            </svg>
            <p className="mt-4 text-gray-600">
              Trend chart visualization will be displayed here
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Integration coming soon with time-series data
            </p>
          </div>
        </div>

        {/* Severity Prediction Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Severity Prediction Test
          </h2>
          <p className="text-gray-600 mb-4">
            Test the severity prediction algorithm by entering incident text below:
          </p>

          <div className="space-y-4">
            <textarea
              value={severityText}
              onChange={(e) => setSeverityText(e.target.value)}
              placeholder="Enter incident description to test severity prediction..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows="4"
            />

            <button
              onClick={handleSeverityPrediction}
              disabled={loading || !severityText.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Analyzing...' : 'Predict Severity'}
            </button>

            {predictionResult && (
              <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Prediction Result
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Severity Score:</span>
                    <span className="font-bold text-gray-900">
                      {(predictionResult.score * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Severity Level:</span>
                    <span
                      className={`px-3 py-1 text-sm font-semibold rounded-full ${
                        predictionResult.severity === 'High'
                          ? 'bg-red-100 text-red-800'
                          : predictionResult.severity === 'Medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {predictionResult.severity}
                    </span>
                  </div>

                  {/* Visual Score Bar */}
                  <div className="mt-4">
                    <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          predictionResult.severity === 'High'
                            ? 'bg-red-500'
                            : predictionResult.severity === 'Medium'
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                        style={{ width: `${predictionResult.score * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> This is a test interface for the severity
              prediction model. The actual implementation will integrate with the
              backend ML service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
