/**
 * API service for communicating with the backend calendar API
 */

// Use environment variable if available, otherwise default to localhost
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Fetches calendar data for a specific month and year
 * @param {number} year - The year (e.g., 2025)
 * @param {number} month - The month (1-12)
 * @returns {Promise<Object>} Calendar month data
 */
export const getCalendarMonth = async (year, month) => {
  try {
    const response = await fetch(`${API_BASE_URL}/calendar/${year}/${month}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching calendar month:', error);
    throw error;
  }
};

/**
 * Fetches calendar data for all 12 months of a year
 * @param {number} year - The year (e.g., 2025)
 * @returns {Promise<Array>} Array of calendar month data
 */
export const getCalendarYear = async (year) => {
  try {
    const response = await fetch(`${API_BASE_URL}/calendar/year/${year}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching calendar year:', error);
    throw error;
  }
};

