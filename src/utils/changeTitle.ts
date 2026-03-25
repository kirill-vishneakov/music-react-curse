export function changeTitle(title: string, len = 40) {
  if (title.length <= len) return title
  return title.slice(0, len - 1) + "..."
}
