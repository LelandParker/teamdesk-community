# Employee Onboarding Workflow Example

This example demonstrates a complete employee onboarding workflow built in TeamDesk.

## Overview

When a new employee record is created, this workflow:

1. Automatically sets the "Onboarding Status" to "Pending"
2. Sends a Slack notification to the HR channel
3. Creates a linked checklist record with standard onboarding tasks
4. Calculates the employee's probation end date (90 business days from start date)

## Setup

### Tables Required

| Table | Key Fields |
|-------|-----------|
| `Employees` | Name, Start Date, Department, Manager, Onboarding Status |
| `Onboarding Tasks` | Employee (link), Task Name, Due Date, Completed |

### Step 1 — Calculated Field: Probation End Date

In the `Employees` table, create a calculated field named **Probation End Date**:

```
WORKDAY([Start Date], 90)
```

This uses TeamDesk's `WORKDAY` function to calculate 90 business days from the start date.

### Step 2 — On After Insert Script

In the `Employees` table, add an **On After Insert** script.
See [`on-after-insert.js`](on-after-insert.js) for the full script.

### Step 3 — Slack Webhook

1. Create a Slack app and configure an incoming webhook for your HR channel.
2. Copy the webhook URL into the `SLACK_WEBHOOK_URL` constant in [`on-after-insert.js`](on-after-insert.js).

## Files

- `on-after-insert.js` — TeamDesk scripting trigger that runs when a new employee record is created
