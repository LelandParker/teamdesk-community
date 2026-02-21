/**
 * Purpose: Fetches records from TeamDesk via the REST API and logs them
 *          to the console. Useful as a starting point for building
 *          external integrations that read data from TeamDesk.
 * Usage:   Run with Node.js: node teamdesk-api-read-records.js
 *          Set the environment variables before running:
 *            TEAMDESK_URL    — Base URL of your TeamDesk database
 *                              e.g. https://www.teamdesk.net/secure/api/v3/12345
 *            TEAMDESK_TOKEN  — Your TeamDesk API token
 *            TABLE_NAME      — The name of the table to query
 *
 * TeamDesk REST API reference:
 *   https://www.teamdesk.net/help/api/
 */

"use strict";

const https = require("https");
const url   = require("url");

const TEAMDESK_URL   = process.env.TEAMDESK_URL;
const TEAMDESK_TOKEN = process.env.TEAMDESK_TOKEN;
const TABLE_NAME     = process.env.TABLE_NAME;

if (!TEAMDESK_URL || !TEAMDESK_TOKEN || !TABLE_NAME) {
  console.error(
    "Error: Please set TEAMDESK_URL, TEAMDESK_TOKEN, and TABLE_NAME environment variables."
  );
  process.exit(1);
}

/**
 * Makes an authenticated GET request to the TeamDesk REST API.
 * @param {string} endpoint - API endpoint path (relative to TEAMDESK_URL)
 * @returns {Promise<object>} - Parsed JSON response
 */
function apiGet(endpoint) {
  return new Promise(function (resolve, reject) {
    var requestUrl = TEAMDESK_URL + endpoint;
    var parsedUrl  = url.parse(requestUrl);

    var options = {
      hostname: parsedUrl.hostname,
      path:     parsedUrl.path,
      method:   "GET",
      headers:  {
        "Authorization": "Token " + TEAMDESK_TOKEN,
        "Accept":        "application/json"
      }
    };

    var req = https.request(options, function (res) {
      var data = "";
      res.on("data", function (chunk) { data += chunk; });
      res.on("end", function () {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error("Failed to parse response: " + data));
        }
      });
    });

    req.on("error", reject);
    req.end();
  });
}

// Fetch and display records from the specified table
apiGet("/select/" + encodeURIComponent(TABLE_NAME) + ".json")
  .then(function (records) {
    console.log("Records from table '" + TABLE_NAME + "':");
    console.log(JSON.stringify(records, null, 2));
    console.log("Total records: " + records.length);
  })
  .catch(function (err) {
    console.error("Error fetching records:", err.message);
    process.exit(1);
  });
