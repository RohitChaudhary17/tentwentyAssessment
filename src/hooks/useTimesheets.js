import { useState, useEffect } from 'react';
import { timesheetService } from '../services/timesheetService';

export const useTimesheets = () => {
  const [timesheets, setTimesheets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTimesheets = async (filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await timesheetService.getTimesheets(filters);
      setTimesheets(data);
    } catch (err) {
      setError('Failed to fetch timesheets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimesheets();
  }, []);

  return {
    timesheets,
    loading,
    error,
    refetch: fetchTimesheets
  };
};
