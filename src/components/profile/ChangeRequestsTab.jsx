export default function ChangeRequestsTab({ changeRequests }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-700';
      case 'approved':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Awaiting Review';
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Rejected';
      default:
        return status;
    }
  };

  const formatFieldName = (field) => {
    return field
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  if (!changeRequests || changeRequests.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-sm">You have no pending change requests.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Field
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Requested Value
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Date Submitted
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Status
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Admin Note
            </th>
          </tr>
        </thead>
        <tbody>
          {changeRequests.map((request) => (
            <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-4 px-4 text-sm font-medium text-gray-900">
                {formatFieldName(request.field)}
              </td>
              <td className="py-4 px-4 text-sm text-gray-700">
                <span className="truncate max-w-xs inline-block">
                  {typeof request.newValue === 'object'
                    ? JSON.stringify(request.newValue).substring(0, 50)
                    : String(request.newValue).substring(0, 50)}
                </span>
              </td>
              <td className="py-4 px-4 text-sm text-gray-600">
                {formatDate(request.createdAt)}
              </td>
              <td className="py-4 px-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(request.status)}`}>
                  {getStatusText(request.status)}
                </span>
              </td>
              <td className="py-4 px-4 text-sm text-gray-600">
                {request.adminNote ? (
                  <span title={request.adminNote} className="truncate max-w-xs inline-block">
                    {request.adminNote}
                  </span>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
