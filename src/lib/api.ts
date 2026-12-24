export const apiBase = process.env.NEXT_PUBLIC_API_URL || "https://api.travelhues.in";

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
