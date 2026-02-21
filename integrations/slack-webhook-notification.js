/**
 * Purpose: Sends a Slack notification via an incoming webhook when a new
 *          record is created in TeamDesk.
 * Usage:   In TeamDesk, go to Table > Scripting > On After Insert.
 *          Set SLACK_WEBHOOK_URL to your Slack incoming webhook URL.
 *          Customize the message fields to match your table's column names.
 *
 * Prerequisites:
 *   - A Slack app with an incoming webhook configured.
 *     See: https://api.slack.com/messaging/webhooks
 *
 * TeamDesk scripting reference:
 *   https://www.teamdesk.net/help/scripting/
 */

(function () {
  var SLACK_WEBHOOK_URL = "https://hooks.slack.com/services/YOUR/WEBHOOK/URL";

  var recordName = record.getValue("Name") || "Unknown";
  var recordId   = record.getId();
  var appUrl     = application.getUrl();

  var message = {
    text: "New record created in TeamDesk",
    attachments: [
      {
        color: "#36a64f",
        fields: [
          { title: "Name",   value: recordName, short: true },
          { title: "Record", value: "<" + appUrl + "|#" + recordId + ">", short: true }
        ]
      }
    ]
  };

  http.post(SLACK_WEBHOOK_URL, {
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(message)
  });
})();
