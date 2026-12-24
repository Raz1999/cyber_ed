// A web or mail address: Latin words joined by dots or @, with an optional path.
const ADDRESS = /([A-Za-z0-9][A-Za-z0-9_-]*(?:[.@][A-Za-z0-9_-]+)+(?:\/[\w-]+)*)/;
const isAddress = (text: string) => ADDRESS.test(text) && /[A-Za-z]/.test(text);
const hasHebrew = (text: string) => /[\u0590-\u05FF]/.test(text);

const protect = (address: string) => `\u2066${address.replace(/-/g, '-\u2060')}\u2069`;

/** Splits text into plain pieces and addresses. */
export function splitAddresses(text: string): { text: string; address: boolean }[] {
  const mixed = hasHebrew(text);
  return text
    .split(new RegExp(ADDRESS, 'g'))
    .filter(Boolean)
    .map(piece =>
      isAddress(piece) ? { text: mixed ? protect(piece) : piece, address: true } : { text: piece, address: false }
    );
}

/**
 * Keeps addresses readable inside Hebrew sentences: isolates their direction and
 * prevents a line break at a hyphen, which would shuffle the parts of the address.
 */
export const protectAddresses = (text: string): string => splitAddresses(text).map(p => p.text).join('');
