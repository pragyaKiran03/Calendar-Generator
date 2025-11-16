namespace CalendarGenerator.Models;

/// <summary>
/// Represents a single day in the calendar
/// </summary>
public class CalendarDay
{
    public string Date { get; set; } = string.Empty; // Format: YYYY-MM-DD
    public int DayNumber { get; set; }
    public bool IsToday { get; set; }
    public bool IsWeekend { get; set; }
}

