import { PRODUCTS } from '../data/products';
import { COUPONS } from '../data/coupons';

export const FREE_DELIVERY_MIN = 999;
export const DELIVERY_FEE = 49;
export const COD_LIMIT = 5000;

export const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');   // 12499 -> ₹12,499
export const discountPct = p => Math.round((p.mrp - p.price) / p.mrp * 100);
export const getProduct = id => PRODUCTS.find(p => p.id === id);
export const getCoupon = code => COUPONS.find(c => c.code === code);
export const fmtDate = (d, opts) => new Date(d).toLocaleDateString('en-IN', opts);

// Is this coupon usable for a bag worth `sell`? If not, say why.
export function couponCheck(c, sell) {
  if (new Date(c.exp + 'T23:59:59') < new Date()) {
    return { ok: false, why: 'Expired on ' + fmtDate(c.exp, { day: 'numeric', month: 'short', year: 'numeric' }) };
  }
  if (sell < c.min) return { ok: false, why: `Add ${inr(c.min - sell)} more to unlock` };
  return { ok: true };
}

export function couponValue(c, sell) {
  const v = c.type === 'flat' ? c.val : Math.min(sell * c.val / 100, c.cap);
  return Math.min(Math.round(v), sell);
}

// The ONE place where every rupee amount is calculated. Every screen reads from this.
export function calcTotals(bag, couponCode) {
  let mrp = 0, sell = 0, count = 0;
  bag.forEach(i => {
    const p = getProduct(i.id);
    mrp += p.mrp * i.qty; sell += p.price * i.qty; count += i.qty;
  });
  const c = getCoupon(couponCode);
  const cd = c && couponCheck(c, sell).ok ? couponValue(c, sell) : 0;
  const delivery = sell === 0 || sell >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
  return { mrp, sell, count, disc: mrp - sell, cd, delivery, pay: sell - cd + delivery };
}
