/**
 * Keeps addresses readable inside Hebrew sentences: isolates their direction and
 * prevents a line break at a hyphen, which would shuffle the parts of the address.
 */
export function protectAddresses(text: string): string {
  if (!/[\u0590-\u05FF]/.test(text)) return text;
  return text.replace(/[A-Za-z0-9][A-Za-z0-9_-]*(?:[.@][A-Za-z0-9_-]+)+(?:\/[\w-]+)*/g, address =>
    /[A-Za-z]/.test(address) ? `\u2066${address.replace(/-/g, '-\u2060')}\u2069` : address
  );
}
