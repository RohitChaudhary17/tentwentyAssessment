import { mockTimesheets } from '../data/mockTimesheets';
import { mockEntries } from '../data/mockEntries';
import { simulateApiCall } from './api';

export const timesheetService = {
  getTimesheets: async (filters = {}) => {
    let filteredTimesheets = [...mockTimesheets];
    
  
    if (filters.status && filters.status !== '' && filters.status !== 'all') {
      filteredTimesheets = filteredTimesheets.filter(t => t.status === filters.status);
    }
    
 
    if (filters.dateRange && filters.dateRange !== '' && filters.dateRange !== 'all') {
      const currentDate = new Date();
      
      filteredTimesheets = filteredTimesheets.filter(timesheet => {
        const startDate = new Date(timesheet.startDate);
        
        switch (filters.dateRange) {
          case 'current-week': {
            const currentWeekStart = new Date(currentDate);
            const dayOfWeek = currentWeekStart.getDay() || 7; 
            currentWeekStart.setDate(currentDate.getDate() - dayOfWeek + 1); 
            currentWeekStart.setHours(0, 0, 0, 0);
            
            const currentWeekEnd = new Date(currentWeekStart);
            currentWeekEnd.setDate(currentWeekStart.getDate() + 4); 
            currentWeekEnd.setHours(23, 59, 59, 999);
            
            return startDate >= currentWeekStart && startDate <= currentWeekEnd;
          }
          
          case 'current-month': {
            const currentMonth = currentDate.getMonth();
            const currentYear = currentDate.getFullYear();
            return startDate.getMonth() === currentMonth && startDate.getFullYear() === currentYear;
          }
          
          case 'last-month': {
            const lastMonth = new Date(currentDate);
            lastMonth.setMonth(currentDate.getMonth() - 1);
            return startDate.getMonth() === lastMonth.getMonth() && startDate.getFullYear() === lastMonth.getFullYear();
          }
          
          case 'last-3-months': {
            const threeMonthsAgo = new Date(currentDate);
            threeMonthsAgo.setMonth(currentDate.getMonth() - 3);
            return startDate >= threeMonthsAgo;
          }
          
          default:
            return true;
        }
      });
    }
    
    // Sort by week number
    filteredTimesheets.sort((a, b) => b.weekNumber - a.weekNumber);
    
    return simulateApiCall(filteredTimesheets);
  },

  getWeeklyEntries: async (weekId) => {
    const entries = mockEntries[weekId] || [];
    return simulateApiCall(entries);
  },

  addTimesheetEntry: async (entryData) => {
    const newEntry = {
      id: Date.now().toString(),
      ...entryData
    };
    

    return simulateApiCall(newEntry);
  },


  getFilterStats: async () => {
    const allTimesheets = [...mockTimesheets];
    
    const stats = {
      total: allTimesheets.length,
      completed: allTimesheets.filter(t => t.status === 'completed').length,
      incomplete: allTimesheets.filter(t => t.status === 'incomplete').length,
      missing: allTimesheets.filter(t => t.status === 'missing').length
    };
    
    return simulateApiCall(stats);
  }
};
