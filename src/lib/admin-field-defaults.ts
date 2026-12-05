export function adminFieldDefault(type: string | undefined, currentValue: unknown): unknown {
  if (currentValue !== null && currentValue !== undefined) return currentValue;
  if (type === "boolean") return false;
  if (type === "number") return 0;
  return "";
}