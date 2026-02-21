/**
 * Purpose: Calculates the number of business days between two dates,
 *          excluding weekends (Saturday and Sunday).
 * Usage:   Create a calculated field in TeamDesk and paste the formula below.
 *          Replace [Start Date] and [End Date] with your actual field names.
 *
 * Formula type: Number
 */

// TeamDesk Formula (paste into the calculated field editor):
//
// NETWORKDAYS([Start Date], [End Date])
//
// Note: TeamDesk's built-in NETWORKDAYS function calculates working days
// between two dates (inclusive of both endpoints), excluding weekends.
// If your TeamDesk version does not have NETWORKDAYS, use the formula below.

// Alternative formula (excludes weekends manually):
//
// (DATEDIF([Start Date], [End Date], "D") + 1)
// - INT((DATEDIF([Start Date], [End Date], "D") + WEEKDAY([Start Date]) - 1) / 7) * 2
// - IF(WEEKDAY([Start Date]) = 1, 1, 0)
// - IF(WEEKDAY([End Date]) = 7, 1, 0)
