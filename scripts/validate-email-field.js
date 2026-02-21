/**
 * Purpose: Validates that an email field contains a properly formatted
 *          email address before saving a record.
 * Usage:   In TeamDesk, go to Table > Scripting > On Before Save.
 *          Paste this script and replace "Email" with your field name.
 *
 * TeamDesk scripting reference:
 *   https://www.teamdesk.net/help/scripting/
 */

(function () {
  var emailField = record.getValue("Email");

  if (!emailField) {
    // Field is empty — skip validation (use a required field constraint instead)
    return;
  }

  // Basic email format validation
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailField)) {
    record.addError("Email", "Please enter a valid email address.");
  }
})();
