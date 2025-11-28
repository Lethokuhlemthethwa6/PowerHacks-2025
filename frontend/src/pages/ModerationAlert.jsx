import { useLocation, useNavigate } from 'react-router-dom';

const ModerationAlert = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { incident, moderationScore } = location.state || {};

  if (!incident || !moderationScore) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
            <svg
              className="h-10 w-10 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Content Flagged for Moderation
          </h2>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800 font-semibold mb-2">
              Moderation Score: {(moderationScore.overallScore * 100).toFixed(1)}%
            </p>
            <p className="text-red-700 text-sm">
              Your incident report has been flagged by our automated moderation system
              and will be reviewed by a moderator before being published.
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-semibold text-gray-900 mb-2">Incident Details:</h3>
            <p className="text-sm text-gray-700 mb-1">
              <span className="font-medium">Title:</span> {incident.title}
            </p>
            <p className="text-sm text-gray-700 mb-1">
              <span className="font-medium">Category:</span> {incident.category}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-medium">Status:</span>{' '}
              <span className="px-2 py-0.5 text-xs font-semibold bg-red-100 text-red-800 rounded-full">
                {incident.status}
              </span>
            </p>
          </div>

          <div className="text-sm text-gray-600 mb-6">
            <p>
              Our moderation team will review your report as soon as possible. You will be
              notified once the review is complete.
            </p>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition"
            >
              Go to Home
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
            >
              View My Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModerationAlert;
