/**
 * Purpose: Sets a "Last Modified By" text field to the name of the current
 *          user whenever a record is saved.
 * Usage:   In TeamDesk, go to Table > Scripting > On Before Save.
 *          Paste this script and replace "Last Modified By" with your field name.
 *
 * TeamDesk scripting reference:
 *   https://www.teamdesk.net/help/scripting/
 */

(function () {
  // application.currentUser() returns an object with name, email, and login
  var currentUser = application.currentUser();

  if (currentUser) {
    record.setValue("Last Modified By", currentUser.name);
  }
})();
