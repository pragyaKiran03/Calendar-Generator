using CalendarGenerator.Models;

namespace CalendarGenerator.Services;

/// <summary>
/// Interface for calendar generation service
/// </summary>
public interface ICalendarService
{
    /// <summary>
    /// Generates calendar data for a specific month and year
    /// </summary>
    Task<CalendarMonth> GetCalendarMonthAsync(int year, int month);

    /// <summary>
    /// Generates calendar data for all 12 months of a year
    /// </summary>
    Task<List<CalendarMonth>> GetCalendarYearAsync(int year);
}

