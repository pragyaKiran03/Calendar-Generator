/**
 * CalendarGrid component - Displays the calendar in a grid layout
 */

import { useTheme } from '../contexts/ThemeContext';
import DayBox from './DayBox';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function CalendarGrid({ calendarData, loading, error }) {
  const { themeConfig } = useTheme();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-500 mb-4"></div>
        <p className="text-sm" style={{ color: themeConfig.textSecondary }}>
          Loading calendar...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-red-700 dark:text-red-400">
        <p className="font-semibold text-lg mb-2">⚠️ Error loading calendar</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  if (!calendarData || !calendarData.weeks || calendarData.weeks.length === 0) {
    return (
      <div className="text-center py-16" style={{ color: themeConfig.textSecondary }}>
        <div className="text-6xl mb-4">📅</div>
        <p className="text-lg font-medium mb-2">No calendar data</p>
        <p className="text-sm">Select a month and year, then click "Generate Calendar"</p>
      </div>
    );
  }

  return (
    <div className="w-full animate-fadeIn">
      {/* Calendar Header */}
      <div className="mb-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
          {calendarData.month} {calendarData.year}
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary-500 to-primary-300 mx-auto rounded-full"></div>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-2 mb-3">
        {WEEKDAYS.map((day, index) => (
          <div
            key={day}
            className={`text-center font-bold py-3 text-sm md:text-base rounded-lg ${
              index >= 5 ? 'text-primary-600 dark:text-primary-400' : ''
            }`}
            style={{ color: index >= 5 ? undefined : themeConfig.textSecondary }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days Grid */}
      <div className="grid grid-cols-7 gap-2 md:gap-3">
        {calendarData.weeks.map((week, weekIndex) =>
          week.map((day, dayIndex) => (
            <DayBox
              key={`${weekIndex}-${dayIndex}`}
              day={day.dayNumber}
              isToday={day.isToday}
              isWeekend={day.isWeekend}
              isOtherMonth={day.dayNumber === 0}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default CalendarGrid;

