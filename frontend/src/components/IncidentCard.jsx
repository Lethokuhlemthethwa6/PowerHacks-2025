import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';

const IncidentCard = ({ incident }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'resolved':
        return 'bg-blue-100 text-blue-800';
      case 'flagged':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      theft: 'bg-purple-100 text-purple-800',
      assault: 'bg-red-100 text-red-800',
      harassment: 'bg-orange-100 text-orange-800',
      accident: 'bg-blue-100 text-blue-800',
      vandalism: 'bg-pink-100 text-pink-800',
      other: 'bg-gray-100 text-gray-800',
    };
    return colors[category] || colors.other;
  };

  return (
    <Link to={`/incident/${incident._id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {incident.title}
          </h3>
          <span
            className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
              incident.status
            )}`}
          >
            {incident.status}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {incident.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span
              className={`px-2 py-1 text-xs font-medium rounded ${getCategoryColor(
                incident.category
              )}`}
            >
              {incident.category}
            </span>
            {incident.location && (
              <span className="text-xs text-gray-500">
                📍 {incident.location.address || 'Location provided'}
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500">{formatDate(incident.createdAt)}</span>
        </div>

        {incident.files && incident.files.length > 0 && (
          <div className="mt-3 flex items-center text-xs text-gray-500">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
              />
            </svg>
            {incident.files.length} file{incident.files.length > 1 ? 's' : ''} attached
          </div>
        )}
      </div>
    </Link>
  );
};

export default IncidentCard;
