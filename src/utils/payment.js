export const BANKS = ['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'];
export const ALL_BANKS = [...BANKS, 'Kotak Bank', 'Bank of Baroda', 'Punjab National Bank', 'Canara Bank', 'Union Bank', 'IDFC First'];
export const EMPTY_PAY = { app: '', upi: '', cno: '', exp: '', cvv: '', cname: '', bank: '' };

export function cardBrand(number) {
  const n = number.replace(/\s/g, '');
  if (/^4/.test(n)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(n)) return 'Mastercard';
  if (/^(60|65|81|82|508)/.test(n)) return 'RuPay';
  return '';
}

export function expiryOk(e) {
  const m = /^(\d{2})\/(\d{2})$/.exec(e);
  if (!m) return false;
  const month = +m[1], year = 2000 + +m[2], now = new Date();
  return month >= 1 && month <= 12 &&
    (year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1));
}

// Returns '' when the chosen method is ready to pay, otherwise a helpful message.
export function payProblem(method, p) {
  if (method === 'upi') {
    if (p.app) return '';
    if (!p.upi) return 'Pick a UPI app or enter your UPI ID.';
    return /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(p.upi) ? '' : 'UPI ID should look like name@bank.';
  }
  if (method === 'card') {
    if (p.cno.replace(/\s/g, '').length !== 16) return p.cno ? 'Card number needs 16 digits.' : 'Enter your card details.';
    if (!cardBrand(p.cno)) return 'We accept Visa, Mastercard and RuPay.';
    if (!expiryOk(p.exp)) return 'Enter a valid expiry date as MM/YY.';
    if (p.cvv.length !== 3) return 'CVV is 3 digits.';
    if (p.cname.trim().length < 2) return 'Enter the name on the card.';
    return '';
  }
  if (method === 'nb') return p.bank ? '' : 'Choose your bank.';
  return ''; // cash on delivery
}

export function methodLabel(method, p) {
  if (method === 'upi') return 'UPI (' + (p.app || p.upi) + ')';
  if (method === 'card') return cardBrand(p.cno) + ' card ending ' + p.cno.replace(/\s/g, '').slice(-4);
  if (method === 'nb') return 'Net banking (' + p.bank + ')';
  return 'Cash on delivery';
}
