/**
 * Purpose: Formats a phone number to a consistent (XXX) XXX-XXXX pattern.
 *          Strips non-numeric characters before formatting.
 * Usage:   Create a calculated field in TeamDesk with field type "Text"
 *          and paste the formula below. Replace [Phone] with your field name.
 *
 * Formula type: Text
 */

// TeamDesk Formula (paste into the calculated field editor):
//
// IF(
//   LEN(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE([Phone],"-",""),"(",""),")","")," ","")) = 10,
//   "(" & LEFT(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE([Phone],"-",""),"(",""),")","")," ",""), 3) & ") "
//       & MID(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE([Phone],"-",""),"(",""),")","")," ",""), 4, 3) & "-"
//       & RIGHT(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE([Phone],"-",""),"(",""),")","")," ",""), 4),
//   [Phone]
// )
//
// This formula formats a 10-digit US phone number.
// If the input is not 10 digits, it returns the original value unchanged.
