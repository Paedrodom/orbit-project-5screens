import { useState } from 'react';
import { COUPONS } from '../data/coupons';
import { useShop } from '../context/ShopContext';
import { couponCheck, couponValue } from '../utils/money';
import CouponCard from '../components/CouponCard';

export default function Coupons({ go }) {
  const { totals, applyCoupon } = useShop();
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');

  const rows = COUPONS.map(c => ({ c, result: couponCheck(c, totals.sell), value: couponValue(c, totals.sell) }));
  const available = rows.filter(r => r.result.ok).sort((a, b) => b.value - a.value);   // best deal first
  const unavailable = rows.filter(r => !r.result.ok);

  function apply(codeToApply) { applyCoupon(codeToApply); go('bag'); }

  function submitManual() {
    const typed = code.trim().toUpperCase();
    const row = rows.find(r => r.c.code === typed);
    if (!typed) setMessage('Type a coupon code first.');
    else if (!row) setMessage(`"${typed}" is not a valid code. Check the spelling and try again.`);
    else if (!row.result.ok) setMessage(`${typed} can't be used yet: ${row.result.why}.`);
    else apply(typed);
  }

  return (
    <>
      <button className="link" onClick={() => go('bag')}>← Back to bag</button>
      <h2 className="title">Coupons</h2>
      <form className="manual" onSubmit={e => { e.preventDefault(); submitManual(); }}>
        <input value={code} onChange={e => { setCode(e.target.value); setMessage(''); }}
          placeholder="Enter coupon code" aria-label="Coupon code" autoComplete="off" />
        <button className="btn" type="submit">Apply code</button>
      </form>
      <div className="err" role="alert">{message}</div>

      <h3 style={{ margin: '14px 0' }}>Available ({available.length})</h3>
      {available.length === 0 && <p>No coupons unlocked yet. Add more to your bag.</p>}
      {available.map((r, i) => <CouponCard key={r.c.code} coupon={r.c} result={r.result} value={r.value} isBest={i === 0} onApply={apply} />)}

      <h3 style={{ margin: '14px 0' }}>Unavailable ({unavailable.length})</h3>
      {unavailable.map(r => <CouponCard key={r.c.code} coupon={r.c} result={r.result} value={r.value} />)}
    </>
  );
}
