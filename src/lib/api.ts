export const apiBase = process.env.NEXT_PUBLIC_API_URL || "https://13.235.93.245.sslip.io";

export function mediaUrl(path: string) {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("blob:") ||
    path.startsWith("data:")
  ) {
    return path;
  }
  return `${apiBase}${path}`;
}
