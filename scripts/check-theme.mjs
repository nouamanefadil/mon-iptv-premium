// Run: node scripts/check-theme.mjs (Node 22.18+). Compares with published sunrise/sunset times.
import assert from "node:assert/strict";
process.env.TZ = "Europe/Paris";
const { autoTheme, sunTimes } = await import("../src/lib/theme.ts");

const published = [
  ["2027-03-20", "06:58", "19:06"],
  ["2027-06-21", "05:47", "21:58"],
  ["2027-09-23", "07:39", "19:47"],
  ["2027-12-21", "08:41", "16:56"]
];
const minutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
for (const [day, rise, set] of published) {
  const { sunrise, sunset } = sunTimes(new Date(`${day}T12:00`));
  assert.ok(Math.abs(sunrise - minutes(rise)) <= 20, `${day} sunrise ${sunrise}`);
  assert.ok(Math.abs(sunset - minutes(set)) <= 20, `${day} sunset ${sunset}`);
  assert.equal(autoTheme(new Date(`${day}T12:00`)), "light");
  for (const night of ["00:00", "03:00", "23:59"]) assert.equal(autoTheme(new Date(`${day}T${night}`)), "dark");
}
for (let day = 1; day <= 366; day++) {
  const { sunrise, sunset } = sunTimes(new Date(2028, 0, day, 12));
  assert.ok(sunrise > 300 && sunrise < 540 && sunset > 960 && sunset < 1330, `day ${day}`);
}

// Casablanca in UTC, because Morocco's clock changes do not follow a summer/winter pattern.
process.env.TZ = "Africa/Casablanca";
for (const [day, rise, set] of [["2027-06-21", "05:21", "19:43"], ["2027-12-21", "07:28", "17:27"]]) {
  const noon = new Date(`${day}T12:00`);
  const { sunrise, sunset } = sunTimes(noon);
  assert.ok(Math.abs(sunrise + noon.getTimezoneOffset() - minutes(rise)) <= 20, `Casablanca ${day} sunrise ${sunrise}`);
  assert.ok(Math.abs(sunset + noon.getTimezoneOffset() - minutes(set)) <= 20, `Casablanca ${day} sunset ${sunset}`);
}
console.log("theme ok");
