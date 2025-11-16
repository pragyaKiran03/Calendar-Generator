namespace CalendarGenerator.Models;

/// <summary>
/// Represents a calendar month with weeks and days
/// </summary>
public class CalendarMonth
{
    public string Month { get; set; } = string.Empty;
    public int Year { get; set; }
    public List<List<CalendarDay>> Weeks { get; set; } = new();
}

