using CalendarGenerator.Models;

namespace CalendarGenerator.Services;

/// <summary>
/// Service for generating calendar data
/// </summary>
public class CalendarService : ICalendarService
{
    private static readonly string[] MonthNames = new[]
    {
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    };

    /// <summary>
    /// Generates calendar data for a specific month and year
    /// </summary>
    public Task<CalendarMonth> GetCalendarMonthAsync(int year, int month)
    {
        var calendarMonth = new CalendarMonth
        {
            Month = MonthNames[month - 1],
            Year = year
        };

        var firstDayOfMonth = new DateTime(year, month, 1);
        var lastDayOfMonth = firstDayOfMonth.AddMonths(1).AddDays(-1);
        var today = DateTime.Today;

        // Start from the Monday of the week containing the first day of the month
        var startDate = firstDayOfMonth;
        var dayOfWeek = (int)startDate.DayOfWeek;
        
        // Adjust to Monday (0 = Monday, 6 = Sunday)
        // C# DayOfWeek: Sunday = 0, Monday = 1, ..., Saturday = 6
        // We want Monday = 0, so we adjust: (dayOfWeek + 6) % 7
        var daysToSubtract = (dayOfWeek == 0 ? 6 : dayOfWeek - 1);
        startDate = startDate.AddDays(-daysToSubtract);

        // End on the Sunday of the week containing the last day of the month
        var endDate = lastDayOfMonth;
        dayOfWeek = (int)endDate.DayOfWeek;
        var daysToAdd = dayOfWeek == 0 ? 0 : 7 - dayOfWeek;
        endDate = endDate.AddDays(daysToAdd);

        var currentDate = startDate;
        var currentWeek = new List<CalendarDay>();

        while (currentDate <= endDate)
        {
            var calendarDay = new CalendarDay
            {
                Date = currentDate.ToString("yyyy-MM-dd"),
                DayNumber = currentDate.Day,
                IsToday = currentDate.Date == today.Date,
                IsWeekend = currentDate.DayOfWeek == DayOfWeek.Saturday || 
                           currentDate.DayOfWeek == DayOfWeek.Sunday
            };

            // Only show day number if it's within the current month
            if (currentDate.Month != month)
            {
                calendarDay.DayNumber = 0; // 0 indicates day from previous/next month
            }

            currentWeek.Add(calendarDay);

            // If we've completed a week (7 days), add it to weeks and start a new week
            if (currentWeek.Count == 7)
            {
                calendarMonth.Weeks.Add(currentWeek);
                currentWeek = new List<CalendarDay>();
            }

            currentDate = currentDate.AddDays(1);
        }

        // Add the last week if it's not complete (shouldn't happen, but safety check)
        if (currentWeek.Count > 0)
        {
            calendarMonth.Weeks.Add(currentWeek);
        }

        return Task.FromResult(calendarMonth);
    }

    /// <summary>
    /// Generates calendar data for all 12 months of a year
    /// </summary>
    public async Task<List<CalendarMonth>> GetCalendarYearAsync(int year)
    {
        var months = new List<CalendarMonth>();

        for (int month = 1; month <= 12; month++)
        {
            var calendarMonth = await GetCalendarMonthAsync(year, month);
            months.Add(calendarMonth);
        }

        return months;
    }
}

