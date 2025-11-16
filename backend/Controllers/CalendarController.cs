using Microsoft.AspNetCore.Mvc;
using CalendarGenerator.Models;
using CalendarGenerator.Services;

namespace CalendarGenerator.Controllers;

/// <summary>
/// Controller for calendar API endpoints
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class CalendarController : ControllerBase
{
    private readonly ICalendarService _calendarService;
    private readonly ILogger<CalendarController> _logger;

    public CalendarController(ICalendarService calendarService, ILogger<CalendarController> logger)
    {
        _calendarService = calendarService;
        _logger = logger;
    }

    /// <summary>
    /// Gets calendar data for a specific month and year
    /// GET /api/calendar/{year}/{month}
    /// </summary>
    [HttpGet("{year}/{month}")]
    public async Task<ActionResult<CalendarMonth>> GetCalendarMonth(int year, int month)
    {
        try
        {
            // Validate month range
            if (month < 1 || month > 12)
            {
                return BadRequest(new { error = "Month must be between 1 and 12" });
            }

            // Validate year range (reasonable bounds)
            if (year < 1 || year > 9999)
            {
                return BadRequest(new { error = "Year must be between 1 and 9999" });
            }

            var calendarMonth = await _calendarService.GetCalendarMonthAsync(year, month);
            return Ok(calendarMonth);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating calendar for {Year}/{Month}", year, month);
            return StatusCode(500, new { error = "An error occurred while generating the calendar" });
        }
    }

    /// <summary>
    /// Gets calendar data for all 12 months of a year
    /// GET /api/calendar/year/{year}
    /// </summary>
    [HttpGet("year/{year}")]
    public async Task<ActionResult<List<CalendarMonth>>> GetCalendarYear(int year)
    {
        try
        {
            // Validate year range
            if (year < 1 || year > 9999)
            {
                return BadRequest(new { error = "Year must be between 1 and 9999" });
            }

            var calendarMonths = await _calendarService.GetCalendarYearAsync(year);
            return Ok(calendarMonths);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating calendar for year {Year}", year);
            return StatusCode(500, new { error = "An error occurred while generating the calendar" });
        }
    }
}

