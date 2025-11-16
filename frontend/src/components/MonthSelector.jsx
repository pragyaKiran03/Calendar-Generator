/**
 * MonthSelector component - Dropdown for selecting a month
 */

import { useTheme } from '../contexts/ThemeContext';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function MonthSelector({ selectedMonth, onMonthChange }) {
  const { themeConfig } = useTheme();
  
  return (
    <div className="flex flex-col">
      <label htmlFor="month-select" className="text-sm font-medium mb-1 transition-colors duration-500" style={{ color: themeConfig.textSecondary }}>
        Month
      </label>
      <select
        id="month-select"
        value={selectedMonth}
        onChange={(e) => onMonthChange(parseInt(e.target.value))}
        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm hover:border-primary-400 dark:border-gray-600 dark:hover:border-primary-500"
      >
        {MONTHS.map((month, index) => (
          <option key={index} value={index + 1}>
            {month}
          </option>
        ))}
      </select>
    </div>
  );
}

export default MonthSelector;

