import { useState } from 'react';
import Modal from '../ui/Modal';
import AddEntryForm from '../forms/AddEntryForm';
import { formatDayName } from '../../utils/dateHelpers';

function WeeklyView({ 
  weekData, 
  entries = [], 
  loading, 
  onAddEntry,
  showAddButton = true 
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');


  const entriesByDate = entries.reduce((acc, entry) => {
    if (!acc[entry.date]) {
      acc[entry.date] = [];
    }
    acc[entry.date].push(entry);
    return acc;
  }, {});

  const handleAddTask = (date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const handleSubmitEntry = async (entryData) => {
    const fullEntryData = {
      ...entryData,
      date: selectedDate,
      dayName: formatDayName(selectedDate)
    };
    
    try {
      await onAddEntry(fullEntryData);
      setIsModalOpen(false);
      setSelectedDate('');
    } catch (error) {
      console.error('Failed to add entry:', error);
    }
  };

  const generateWeekDates = (weekData) => {
    const startDate = new Date(weekData.startDate);
    const dates = [];
    
    for (let i = 0; i < 5; i++) { 
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    return dates;
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-200 rounded"></div>
        ))}
      </div>
    );
  }

  const weekDates = generateWeekDates(weekData);

  return (
    <div className="space-y-6 bg-white w-full">
      
      <div className="space-y-0 bg-white rounded-lg  overflow-hidden">
        {weekDates.map((date, index) => {
          const dayEntries = entriesByDate[date] || [];
          const dayName = formatDayName(date);
          
          return (
            <div key={date}>
              {/* Day Header */}
              <div className="px-6 py-4 ">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 text-base">{dayName}</h3>
                </div>
              </div>
              
              {/* Day Entries */}
              <div className="px-6">
                {dayEntries.length > 0 ? (
                  dayEntries.map((entry, entryIndex) => (
                    <div key={entry.id} className={`py-4 ${entryIndex !== dayEntries.length - 1 ? '' : ''}`}>
                      <div className="flex justify-between items-center border-2 border-gray-100 rounded-lg p-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-1">
                            {entry.projectName}
                          </h4>
                        </div>
                        <div className="text-right ml-4 flex  space-x-2">
                          <div className="text-right flex space-x-2 items-center">
                            <div className="text-sm font-medium text-gray-300">
                              {entry.hours} hrs
                            </div>
                            <div className="text-xs text-blue-600 bg-[#E1EFFE] p-1 rounded-md cursor-pointer">
                              Project Name
                            </div>
                          </div>
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-6 text-center">
                    <p className="text-gray-500 text-sm">No tasks added for this day</p>
                  </div>
                )}
                
                {/* Add new task button - positioned at bottom of each day */}
                {showAddButton && (
                  <div className="py-4">
                    <button
                      onClick={() => handleAddTask(date)}
                      className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-400 hover:border-primary hover:bg-primary-50 transition-colors text-sm font-medium flex items-center justify-center space-x-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                      </svg>
                      <span>Add new task</span>
                    </button>
                  </div>
                )}
              </div>
              
              {/* Separator between days (except last day) */}
              {index < weekDates.length - 1 && (
                <div className=""></div>
              )}
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Entry"
        size="md"
      >
        <AddEntryForm
          onSubmit={handleSubmitEntry}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}

export default WeeklyView;
