export const mockTimesheets = [
  {
    id: '1',
    weekNumber: 1,
    dateRange: '1 - 5 January, 2024',
    status: 'completed',
    totalHours: 40,
    startDate: '2024-01-01',
    endDate: '2024-01-05'
  },
  {
    id: '2',
    weekNumber: 2,
    dateRange: '8 - 12 January, 2024',
    status: 'completed',
    totalHours: 40,
    startDate: '2024-01-08',
    endDate: '2024-01-12'
  },
  {
    id: '3',
    weekNumber: 3,
    dateRange: '15 - 19 January, 2024',
    status: 'incomplete',
    totalHours: 32,
    startDate: '2024-01-15',
    endDate: '2024-01-19'
  },
  {
    id: '4',
    weekNumber: 4,
    dateRange: '22 - 26 January, 2024',
    status: 'completed',
    totalHours: 40,
    startDate: '2024-01-22',
    endDate: '2024-01-26'
  },
  {
    id: '5',
    weekNumber: 5,
    dateRange: '28 January - 1 February, 2024',
    status: 'missing',
    totalHours: 0,
    startDate: '2024-01-28',
    endDate: '2024-02-01'
  },
  // Add some current month data for testing
  {
    id: '6',
    weekNumber: 42,
    dateRange: '14 - 18 October, 2025',
    status: 'completed',
    totalHours: 40,
    startDate: '2025-10-14',
    endDate: '2025-10-18'
  },
  {
    id: '7',
    weekNumber: 41,
    dateRange: '7 - 11 October, 2025',
    status: 'incomplete',
    totalHours: 28,
    startDate: '2025-10-07',
    endDate: '2025-10-11'
  },
  {
    id: '8',
    weekNumber: 40,
    dateRange: '30 September - 4 October, 2025',
    status: 'missing',
    totalHours: 0,
    startDate: '2025-09-30',
    endDate: '2025-10-04'
  }
];
