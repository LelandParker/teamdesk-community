/**
 * Purpose: On After Insert trigger for the Employees table.
 *          Sets the onboarding status, sends a Slack notification,
 *          and creates default onboarding task records.
 * Usage:   In TeamDesk, go to Employees > Scripting > On After Insert.
 *          Update SLACK_WEBHOOK_URL with your webhook URL.
 *
 * TeamDesk scripting reference:
 *   https://www.teamdesk.net/help/scripting/
 */

(function () {
  var SLACK_WEBHOOK_URL = "https://hooks.slack.com/services/YOUR/WEBHOOK/URL";

  var employeeName  = record.getValue("Name")       || "New Employee";
  var department    = record.getValue("Department")  || "Unknown";
  var startDate     = record.getValue("Start Date");
  var employeeId    = record.getId();

  // ── 1. Set default onboarding status ──────────────────────────────────────
  record.setValue("Onboarding Status", "Pending");

  // ── 2. Send Slack notification to HR channel ───────────────────────────────
  var message = {
    text: ":wave: New employee added to TeamDesk",
    attachments: [
      {
        color: "#4CAF50",
        fields: [
          { title: "Name",       value: employeeName, short: true },
          { title: "Department", value: department,   short: true },
          { title: "Start Date", value: startDate ? startDate.toLocaleDateString() : "TBD", short: true }
        ]
      }
    ]
  };

  http.post(SLACK_WEBHOOK_URL, {
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(message)
  });

  // ── 3. Create default onboarding tasks ────────────────────────────────────
  var defaultTasks = [
    "Complete new hire paperwork",
    "Set up workstation",
    "IT accounts and access provisioning",
    "Review company policies",
    "Meet with manager",
    "Complete compliance training"
  ];

  defaultTasks.forEach(function (taskName) {
    var taskRecord = table("Onboarding Tasks").newRecord();
    taskRecord.setValue("Employee", employeeId);
    taskRecord.setValue("Task Name", taskName);
    taskRecord.setValue("Completed", false);
    taskRecord.save();
  });
})();
