import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { calcTotals, couponCheck, getCoupon, getProduct, inr } from '../utils/money';

const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);

const MAX_QTY = 10;

export function ShopProvider({ children }) {
  const [bag, setBag] = useLocalStorage('bag', []);          // [{ id, variant, qty }]
  const [coupon, setCoupon] = useLocalStorage('coupon', null);
  const [toast, setToast] = useState(null);                  // { msg, undo, key }

  const showToast = useCallback((msg, undo) => setToast({ msg, undo, key: Date.now() }), []);
  const totals = useMemo(() => calcTotals(bag, coupon), [bag, coupon]);

  // If the bag changes and the coupon no longer qualifies, drop it and tell the shopper.
  useEffect(() => {
    const c = getCoupon(coupon);
    if (c && !couponCheck(c, totals.sell).ok) {
      setCoupon(null);
      showToast(`${c.code} removed: bag is below ${inr(c.min)}`);
    }
  }, [coupon, totals.sell, setCoupon, showToast]);

  function addToBag(id, variant) {
    setBag(b => {
      const line = b.find(i => i.id === id && i.variant === variant);
      if (line) return b.map(i => (i === line ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i));
      return [...b, { id, variant, qty: 1 }];
    });
    showToast(`${getProduct(id).name} (${variant}) added to bag`);
  }

  function changeQty(index, delta) {
    setBag(b => b.map((i, n) => (n === index ? { ...i, qty: Math.min(MAX_QTY, Math.max(1, i.qty + delta)) } : i)));
  }

  function removeLine(index) {
    const gone = bag[index];
    setBag(b => b.filter((_, n) => n !== index));
    showToast(`${getProduct(gone.id).name} removed`, () =>
      setBag(b => { const copy = [...b]; copy.splice(index, 0, gone); return copy; }));
  }

  // Change a line's variant. If that variant is already in the bag, merge the two lines.
  function changeVariant(index, variant) {
    setBag(b => {
      const line = { ...b[index], variant };
      const twin = b.findIndex((x, n) => n !== index && x.id === line.id && x.variant === variant);
      if (twin >= 0) {
        return b
          .map((x, n) => (n === twin ? { ...x, qty: Math.min(MAX_QTY, x.qty + line.qty) } : x))
          .filter((_, n) => n !== index);
      }
      return b.map((x, n) => (n === index ? line : x));
    });
  }

  function applyCoupon(code) { setCoupon(code); showToast(`${code} applied`); }
  function removeCoupon() { setCoupon(null); }
  function clearCart() { setBag([]); setCoupon(null); }

  const value = {
    bag, coupon, totals, toast,
    addToBag, changeQty, removeLine, changeVariant,
    applyCoupon, removeCoupon, clearCart, showToast, dismissToast: () => setToast(null)
  };
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
