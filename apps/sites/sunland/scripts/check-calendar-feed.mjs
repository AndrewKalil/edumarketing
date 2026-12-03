// Proves the calendar feed on a running site is one a calendar app can read.
// Usage: node scripts/check-calendar-feed.mjs https://<school domain>
const FEED_PATH = "/calendar.ics";
const EXPECTED_TYPE = "text/calendar";
const LOCAL_ADDRESS = /^http:\/\/(localhost|127\.0\.0\.1)/;

const site = process.argv[2];
if (!site) {
  console.error("Give the site address, e.g. node scripts/check-calendar-feed.mjs https://example.org");
  process.exit(1);
}

const url = new URL(FEED_PATH, site).href;
// Redirects are not followed: a login or challenge page would stop a calendar app.
const response = await fetch(url, { redirect: "manual" });
const body = await response.text();
const uids = body.replace(/\r\n /g, "").match(/^UID:.*$/gm) ?? [];
const type = response.headers.get("content-type") ?? "";

const checks = [
  ["the address is https", url.startsWith("https://") || LOCAL_ADDRESS.test(url)],
  [`answers 200 without redirecting (got ${response.status})`, response.status === 200],
  [`is sent as ${EXPECTED_TYPE} (got "${type}")`, type.startsWith(EXPECTED_TYPE)],
  ["starts and ends as a calendar", body.startsWith("BEGIN:VCALENDAR") && body.trimEnd().endsWith("END:VCALENDAR")],
  [`holds at least one entry (found ${uids.length})`, uids.length > 0],
  ["gives every entry its own id", new Set(uids).size === uids.length],
];

checks.forEach(([label, isPassing]) => console.log(`${isPassing ? "PASS" : "FAIL"}  ${label}`));
process.exit(checks.every(([, isPassing]) => isPassing) ? 0 : 1);
