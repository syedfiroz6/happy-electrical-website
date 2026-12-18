
const BASE_PATH =
  process.env.NODE_ENV === "production"
    ? "/happy-electrical-website"
    : "";

export function sitePath(path: string) {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
