// type 'flat' = fixed rupees off. type 'pct' = percentage off, limited by `cap`.
export const COUPONS = [
  { code: 'LAUNCH200', title: 'Flat ₹200 off',       desc: 'A welcome gift on your first haul.',  min: 999,  exp: '2027-12-31', type: 'flat', val: 200 },
  { code: 'ORBIT15',   title: '15% off, up to ₹300', desc: 'Big baskets get a bigger discount.',  min: 1499, exp: '2027-12-31', type: 'pct',  val: 15, cap: 300 },
  { code: 'SNACK10',   title: '10% off, up to ₹50',  desc: 'For the snack-heavy astronaut.',      min: 299,  exp: '2027-06-30', type: 'pct',  val: 10, cap: 50 },
  { code: 'MOON500',   title: 'Flat ₹500 off',       desc: 'Treat yourself to the big stuff.',    min: 3999, exp: '2027-12-31', type: 'flat', val: 500 },
  { code: 'TINY50',    title: 'Flat ₹50 off',        desc: 'Small order, small thank-you.',       min: 199,  exp: '2027-12-31', type: 'flat', val: 50 },
  { code: 'OLDSKY',    title: '20% off, up to ₹400', desc: 'This offer has left the atmosphere.', min: 500,  exp: '2026-01-01', type: 'pct',  val: 20, cap: 400 }
];
