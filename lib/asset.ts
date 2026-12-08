// GitHub Pages e site /velora subpath e chole, tai public folder er file path e prefix lage
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return `${BASE_PATH}${path}`;
}