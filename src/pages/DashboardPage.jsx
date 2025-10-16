import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import FilterBar from '../components/dashboard/FilterBar';
import TimesheetTable from '../components/dashboard/TimesheetTable';
import { useTimesheets } from '../hooks/useTimesheets';

function DashboardPage() {
  const navigate = useNavigate();
  const { timesheets, loading, refetch } = useTimesheets();
  const [currentFilters, setCurrentFilters] = useState({
    dateRange: '',
    status: ''
  });

  const handleFilterChange = (newFilters) => {
    setCurrentFilters(newFilters);
    refetch(newFilters);
  };

  const handleViewWeek = (weekId) => {
    navigate(`/timesheet/${weekId}`);
  };

  const handleUpdateWeek = (weekId) => {
    navigate(`/timesheet/${weekId}`);
  };

  const handleCreateWeek = (weekId) => {
    navigate(`/timesheet/${weekId}`);
  };

  return (
    <Layout>
      <div className="space-y-6 bg-white rounded-lg p-8 shadow-soft">
   
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Timesheets</h1>
        </div>

    
        <FilterBar 
          onFilterChange={handleFilterChange}
        />

     
        <TimesheetTable
          timesheets={timesheets}
          loading={loading}
          onViewWeek={handleViewWeek}
          onUpdateWeek={handleUpdateWeek}
          onCreateWeek={handleCreateWeek}
        />

        {/* Pagination */}
        <div className="flex items-center justify-between bg-white px-4 py-3 ">
          <div className="flex items-center">
            <span className="text-sm text-gray-700">
              Showing <span className="font-medium">{timesheets.length}</span> timesheets
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              disabled
              className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 cursor-default rounded-l-md"
            >
              Previous
            </button>
            <button
              disabled
              className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 cursor-default rounded-r-md"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default DashboardPage;
