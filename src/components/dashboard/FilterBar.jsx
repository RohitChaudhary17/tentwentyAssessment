import { useState } from 'react';
import Select from '../ui/Select';

 function FilterBar({ onFilterChange }) {
  const [filters, setFilters] = useState({
    dateRange: '',
    status: ''
  });

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'current-week', label: 'Current Week' },
    { value: 'current-month', label: 'Current Month' },
    { value: 'last-month', label: 'Last Month' },
    { value: 'last-3-months', label: 'Last 3 Months' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'completed', label: 'Completed' },
    { value: 'incomplete', label: 'Incomplete' },
    { value: 'missing', label: 'Missing' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white p-4 rounded-lg  mb-6">
      <div className="flex items-center gap-4">
        {/* Date Range Dropdown */}
        <div className="w-48">
          <Select
            value={filters.dateRange}
            onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            options={dateRangeOptions}
            placeholder="Date Range"
            className="text-sm"
          />
        </div>
        
        {/* Status Dropdown  */}
        <div className="w-40">
          <Select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            options={statusOptions}
            placeholder="Status"
            className="text-sm"
          />
        </div>
      </div>
    </div>
  );
}

export default FilterBar
