# Contributing to teamdesk-community

Thank you for your interest in contributing to the TeamDesk community repository! This guide will help you get started.

## How to Contribute

### 1. Choose the Right Directory

Place your contribution in the appropriate directory:

| Directory | Contents |
|-----------|----------|
| `formulas/` | Calculated field formulas and expressions |
| `scripts/` | JavaScript snippets for TeamDesk scripting |
| `integrations/` | API integrations with third-party services |
| `examples/` | Full example applications and workflows |

### 2. File Naming

Use descriptive, lowercase file names with hyphens as separators:

- `formulas/calculate-business-days.js`
- `scripts/validate-email-field.js`
- `integrations/slack-webhook-notification.js`
- `examples/employee-onboarding-workflow/`

### 3. File Header

Every file should start with a header comment describing:

- **Purpose**: What the code does
- **Usage**: How to use it in TeamDesk
- **Author**: Your name or GitHub handle (optional)
- **TeamDesk version**: The version it was tested on (if applicable)

Example:

```javascript
/**
 * Purpose: Calculates the number of business days between two dates,
 *          excluding weekends and US federal holidays.
 * Usage:   Use as a calculated field formula. Set field1 to start date
 *          and field2 to end date.
 * Author:  @yourhandle
 */
```

### 4. Submit a Pull Request

1. Fork this repository
2. Create a new branch: `git checkout -b feature/my-contribution`
3. Add your files following the guidelines above
4. Commit your changes: `git commit -m "Add: brief description of contribution"`
5. Push to your fork: `git push origin feature/my-contribution`
6. Open a pull request against the `main` branch

## Code Standards

- Keep files focused on a single purpose
- Include comments explaining non-obvious logic
- Test your code in TeamDesk before submitting
- Do not include any sensitive data, API keys, or credentials

## Questions?

Feel free to open an issue if you have questions or suggestions for improving this repository.
