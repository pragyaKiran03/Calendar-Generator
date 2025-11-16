/**
 * HomePage component - Main page with integrated calendar UI
 */

import { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import MonthSelector from '../components/MonthSelector';
import YearSelector from '../components/YearSelector';
import ThemeSwitcher from '../components/ThemeSwitcher';
import CalendarGrid from '../components/CalendarGrid';
import { getCalendarMonth } from '../services/api';

function HomePage() {
  const { themeConfig } = useTheme();
  const today = new Date();
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth() + 1);
  const [calendarData, setCalendarData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load calendar for current month on mount
  useEffect(() => {
    loadCalendar(selectedYear, selectedMonth);
  }, []);

  const loadCalendar = async (year, month) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getCalendarMonth(year, month);
      setCalendarData(data);
    } catch (err) {
      setError(err.message || 'Failed to load calendar');
      setCalendarData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateCalendar = () => {
    loadCalendar(selectedYear, selectedMonth);
  };

  const handlePreviousMonth = () => {
    let newMonth = selectedMonth - 1;
    let newYear = selectedYear;
    
    if (newMonth < 1) {
      newMonth = 12;
      newYear -= 1;
    }
    
    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
    loadCalendar(newYear, newMonth);
  };

  const handleNextMonth = () => {
    let newMonth = selectedMonth + 1;
    let newYear = selectedYear;
    
    if (newMonth > 12) {
      newMonth = 1;
      newYear += 1;
    }
    
    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
    loadCalendar(newYear, newMonth);
  };

  const handleToday = () => {
    const now = new Date();
    setSelectedMonth(now.getMonth() + 1);
    setSelectedYear(now.getFullYear());
    loadCalendar(now.getFullYear(), now.getMonth() + 1);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${themeConfig.bg} transition-all duration-500`}>
      {/* Navigation Bar */}
      <nav className={`${themeConfig.nav} ${themeConfig.shadow} border-b ${themeConfig.border} transition-all duration-500`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="text-3xl">📅</div>
              <h1 className={`text-2xl md:text-3xl font-bold ${themeConfig.text} transition-colors duration-500`}>
                Calendar Generator
              </h1>
            </div>
            <ThemeSwitcher />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Control Panel Card */}
        <div className={`${themeConfig.card} rounded-2xl ${themeConfig.shadow} p-6 md:p-8 mb-6 border ${themeConfig.border} transition-all duration-500`}>
          <div className="flex flex-col md:flex-row gap-4 items-end">
            {/* Month Selector */}
            <div className="flex-1 w-full md:w-auto">
              <MonthSelector
                selectedMonth={selectedMonth}
                onMonthChange={setSelectedMonth}
              />
            </div>

            {/* Year Selector */}
            <div className="flex-1 w-full md:w-auto">
              <YearSelector
                selectedYear={selectedYear}
                onYearChange={setSelectedYear}
              />
            </div>

            {/* Today Button */}
            <button
              onClick={handleToday}
              className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105"
              aria-label="Go to today"
            >
              Today
            </button>

            {/* Navigation Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handlePreviousMonth}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 font-medium shadow-sm hover:shadow-md transform hover:scale-105"
                aria-label="Previous month"
              >
                ← Prev
              </button>
              <button
                onClick={handleNextMonth}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 font-medium shadow-sm hover:shadow-md transform hover:scale-105"
                aria-label="Next month"
              >
                Next →
              </button>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateCalendar}
              disabled={loading}
              className="px-6 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin">⏳</span>
                  Loading...
                </span>
              ) : (
                '✨ Generate'
              )}
            </button>
          </div>
        </div>

        {/* Calendar Grid Card */}
        <div className={`${themeConfig.card} rounded-2xl ${themeConfig.shadow} p-6 md:p-8 border ${themeConfig.border} transition-all duration-500`}>
          <CalendarGrid
            calendarData={calendarData}
            loading={loading}
            error={error}
          />
        </div>
      </main>
    </div>
  );
}

export default HomePage;

