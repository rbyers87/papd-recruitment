import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addDays } from 'date-fns';

interface DateSelectorProps {
  selectedDate: Date;
  onChange: (date: Date) => void;
}

export function DateSelector({ selectedDate, onChange }: DateSelectorProps) {
  const handlePrevDay = () => {
    onChange(addDays(selectedDate, -1));
  };

  const handleNextDay = () => {
    onChange(addDays(selectedDate, 1));
  };

  const handleToday = () => {
    onChange(new Date());
  };

  return (
    <div className="flex items-center justify-between mb-4 bg-white dark:bg-darkBackground rounded-lg shadow-sm p-4 transition-all duration-300">
      <button
        onClick={handlePrevDay}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
        aria-label="Previous day"
      >
        <ChevronLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
      </button>
      
      <div className="flex items-center space-x-4">
        <span className="text-lg font-medium text-gray-900 dark:text-gray-100">
          {format(selectedDate, 'EEEE, MMMM d, yyyy')}
        </span>
        <button
          onClick={handleToday}
          className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-500 font-medium"
        >
          Today
        </button>
      </div>

      <button
        onClick={handleNextDay}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
        aria-label="Next day"
      >
        <ChevronRight className="h-5 w-5 text-gray-600 dark:text-gray-400" />
      </button>
    </div>
  );
}
