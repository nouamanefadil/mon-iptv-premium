export type Theme = "dark" | "light";

const rad = Math.PI / 180;

const places: Record<string, { latitude: number; longitude: number }> = {
  "Europe/Paris": { latitude: 46.6, longitude: 2.5 },
  "Africa/Casablanca": { latitude: 33.6, longitude: -7.6 }
};

// shortcut: other time zones use France's latitude and a longitude guessed from the UTC offset, add them to `places` if they matter.
function visitorPlace(now: Date) {
  const standardOffset = Math.max(...[0, 6].map((month) => new Date(now.getFullYear(), month, 1).getTimezoneOffset()));
  return places[Intl.DateTimeFormat().resolvedOptions().timeZone] ?? { latitude: 46.6, longitude: -standardOffset / 4 };
}

/** Sunrise and sunset in minutes after midnight on the browser's clock. */
export function sunTimes(now: Date) {
  const place = visitorPlace(now);
  const latitude = place.latitude * rad;
  const day = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 0)) / 86400000);
  const declination = -23.44 * rad * Math.cos((2 * Math.PI * (day + 10)) / 365);
  const b = (2 * Math.PI * (day - 81)) / 364;
  const equationOfTime = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const noon = 720 - 4 * place.longitude - equationOfTime - now.getTimezoneOffset();
  // -0.833 degrees: the sun's upper edge touching the horizon, including refraction.
  const hourAngle = Math.acos(
    (Math.sin(-0.833 * rad) - Math.sin(latitude) * Math.sin(declination)) / (Math.cos(latitude) * Math.cos(declination))
  );
  const halfDay = (hourAngle / rad) * 4;
  return { sunrise: noon - halfDay, sunset: noon + halfDay };
}

export function autoTheme(now = new Date()): Theme {
  const minutes = now.getHours() * 60 + now.getMinutes();
  const { sunrise, sunset } = sunTimes(now);
  return minutes >= sunrise && minutes < sunset ? "light" : "dark";
}

/** The visitor's own choice for this visit, otherwise the automatic theme. */
export function currentTheme(): Theme {
  const chosen = sessionStorage.getItem("theme");
  return chosen === "light" || chosen === "dark" ? chosen : autoTheme();
}
