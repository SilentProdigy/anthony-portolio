// Shared by the browser and lead endpoint. Keep the SQL constraint synchronized.
export const SERVICE_CATALOG = {
  "ghl-automation": "GHL Specialist",
  "web-development": "Web Specialist",
  "graphic-design": "Graphic Design",
  "social-media-management": "Social Media Management",
  "technical-support": "Technical Support"
} as const;
export const OTHER_SERVICE = 'Multiple Services / Not Sure Yet';
export const ALLOWED_SERVICES = [...Object.values(SERVICE_CATALOG), OTHER_SERVICE];
export function isServiceSlug(value: string): value is keyof typeof SERVICE_CATALOG {
  return Object.prototype.hasOwnProperty.call(SERVICE_CATALOG, value);
}
