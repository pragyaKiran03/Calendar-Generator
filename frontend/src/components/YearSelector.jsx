/**
 * YearSelector component - Dropdown for selecting a year
 */

import { useTheme } from '../contexts/ThemeContext';

function YearSelector({ selectedYear, onYearChange }) {
  const { themeConfig } = useTheme();
  const currentYear = new Date().getFullYear();
  const years = [];
  
  // Generate years from 10 years ago to 10 years in the future
  for (let i = currentYear - 10; i <= currentYear + 10; i++) {
    years.push(i);
  }

  return (
    <div className="flex flex-col">
      <label htmlFor="year-select" className="text-sm font-medium mb-1 transition-colors duration-500" style={{ color: themeConfig.textSecondary }}>
        Year
      </label>
      <select
        id="year-select"
        value={selectedYear}
        onChange={(e) => onYearChange(parseInt(e.target.value))}
        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm hover:border-primary-400 dark:border-gray-600 dark:hover:border-primary-500"
      >
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </div>
  );
}

export default YearSelector;

