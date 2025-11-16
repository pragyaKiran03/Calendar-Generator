/**
 * DayBox component - Individual day cell in the calendar grid
 */

import { useTheme } from '../contexts/ThemeContext';

function DayBox({ day, isToday, isWeekend, isOtherMonth }) {
  const { theme, themeConfig } = useTheme();
  const baseClasses = "flex items-center justify-center h-14 md:h-16 rounded-xl transition-all duration-300 font-medium cursor-pointer transform hover:scale-105";
  
  let dayClasses = baseClasses;
  
  if (isOtherMonth) {
    // Days from previous/next month - faded appearance
    if (theme === 'dark') {
      dayClasses += " text-gray-600 bg-gray-700/30 hover:bg-gray-700/50";
    } else {
      dayClasses += " text-gray-300 bg-gray-50 hover:bg-gray-100";
    }
  } else if (isToday) {
    // Today - highlighted with primary color and animation
    dayClasses += " bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg transform scale-110 font-bold ring-2 ring-primary-300 ring-offset-2 animate-pulse";
  } else if (isWeekend) {
    // Weekend - light background color with theme awareness
    if (theme === 'dark') {
      dayClasses += " bg-blue-900/30 text-blue-300 hover:bg-blue-900/50 hover:shadow-md";
    } else {
      dayClasses += " bg-blue-50 text-blue-700 hover:bg-blue-100 hover:shadow-md";
    }
  } else {
    // Regular weekday
    if (theme === 'dark') {
      dayClasses += " bg-gray-700/50 text-gray-200 hover:bg-gray-700 hover:shadow-md";
    } else {
      dayClasses += " bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md";
    }
  }

  return (
    <div className={dayClasses}>
      <span className="text-sm md:text-base">{day > 0 ? day : ''}</span>
    </div>
  );
}

export default DayBox;

