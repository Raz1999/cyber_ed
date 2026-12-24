import { protectAddresses, splitAddresses } from '../src/utils/bidi';

it('isolates an address inside a Hebrew sentence and keeps it on one line', () => {
  expect(protectAddresses('הסוף: shipping-update.com. השם')).toBe('הסוף: \u2066shipping-\u2060update.com\u2069. השם');
});
it('leaves everything else alone', () => {
  for (const text of ['israel-post.shipping-update.com', 'יש לשלם 8.50 ₪', 'בשעה 10:40.', 'מייל מ־DHL']) {
    expect(protectAddresses(text)).toBe(text);
  }
});
it('finds the address inside a sentence, but not a price', () => {
  expect(splitAddresses('לתשלום: il-bill.com').map(p => p.address)).toEqual([false, true]);
  expect(splitAddresses('יש לשלם 8.50 ₪').some(p => p.address)).toBe(false);
});
