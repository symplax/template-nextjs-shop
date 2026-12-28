// The shop's name and words. The products are in the database (table shop_products); these are the first ones.
export const shop = { name: 'my shop', headline: 'New this week', line: 'Free delivery in Lagos' };
export const money = (n) => `₦${Number(n).toLocaleString('en-NG')}`;

export const firstProducts = [
  { slug: 'canvas-tote', name: 'Canvas tote', price: 8500, colour: '#d8b98a', text: 'Heavy cotton, one inside pocket.' },
  { slug: 'trail-shoe', name: 'Trail shoe', price: 42000, colour: '#7f9b82', text: 'Grips wet ground, dries fast.' },
  { slug: 'rain-shell', name: 'Rain shell', price: 31000, colour: '#6f93b5', text: 'Light, packs into its own pocket.' },
  { slug: 'wool-cap', name: 'Wool cap', price: 6200, colour: '#b0695a', text: 'Warm, soft, one size.' },
  { slug: 'day-bag', name: 'Day bag', price: 27500, colour: '#59606e', text: 'Fits a laptop and lunch.' },
  { slug: 'linen-shirt', name: 'Linen shirt', price: 18900, colour: '#c9c4b2', text: 'For hot afternoons.' },
];
