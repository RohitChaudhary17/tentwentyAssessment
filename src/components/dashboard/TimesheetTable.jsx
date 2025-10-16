import Table, { TableRow, TableCell } from '../ui/Table';
import StatusBadge from '../ui/StatusBadge';

 function TimesheetTable({ 
  timesheets = [], 
  loading, 
  onViewWeek, 
  onUpdateWeek, 
  onCreateWeek 
}) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-soft p-8">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mx-auto mb-4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!timesheets.length) {
    return (
      <div className="bg-white rounded-lg shadow-soft p-8">
        <div className="text-center">
          <p className="text-gray-500">No timesheets found.</p>
        </div>
      </div>
    );
  }

  const headers = ['Week #', 'Date', 'Status', 'Actions'];

  return (
    <Table headers={headers}>
      {timesheets.map((timesheet) => (
        <TableRow key={timesheet.id}>
          <TableCell className='bg-[#F9FAFB]'>
            <span className="font-medium text-gray-900">{timesheet.weekNumber}</span>
          </TableCell>
          
          <TableCell>
            <span className="text-gray-900">{timesheet.dateRange}</span>
          </TableCell>
          
          <TableCell>
            <StatusBadge status={timesheet.status} />
          </TableCell>
          
          <TableCell>
            <div className="flex items-center space-x-2">
              {timesheet.status === 'completed' ? (
                <button
                  onClick={() => onViewWeek(timesheet.id)}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
                >
                  View
                </button>
              ) : timesheet.status === 'incomplete' ? (
                <button
                  onClick={() => onUpdateWeek(timesheet.id)}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
                >
                  Update
                </button>
              ) : (
                <button
                  onClick={() => onCreateWeek(timesheet.id)}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
                >
                  Create
                </button>
              )}
            </div>
          </TableCell>
        </TableRow>
      ))}
    </Table>
  );
}

export default TimesheetTable
