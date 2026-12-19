import { useEffect, useRef, useState } from 'react';
import { useShop } from '../context/ShopContext';
import useLocalStorage from '../hooks/useLocalStorage';
import { COD_LIMIT, fmtDate, getProduct, inr } from '../utils/money';
import { EMPTY_PAY, methodLabel, payProblem } from '../utils/payment';
import AddressBox from '../components/AddressBox';
import PaymentForm from '../components/PaymentForm';
import PriceSummary from '../components/PriceSummary';

export default function Checkout({ go, onPaid }) {
  const { bag, coupon, totals } = useShop();
  const [savedMethod, setMethod] = useLocalStorage('method', 'upi');   // remembers the last used method
  const [pay, setPay] = useState(EMPTY_PAY);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const busy = useRef(false);     // blocks double taps instantly (state updates are not instant)
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  // COD is not allowed for big orders, so fall back to UPI.
  const method = savedMethod === 'cod' && totals.pay >= COD_LIMIT ? 'upi' : savedMethod;
  const problem = payProblem(method, pay);

  function handlePay() {
    if (busy.current || problem) return;
    busy.current = true; setProcessing(true); setError('');
    timer.current = setTimeout(() => {
      busy.current = false; setProcessing(false);
      // Mock failure path: this UPI ID always fails.
      if (method === 'upi' && pay.upi.toLowerCase() === 'fail@upi') {
        return setError('Payment failed: the bank did not approve it. Try again or pick another method.');
      }
      const now = new Date();
      onPaid({
        id: 'OJ' + Math.floor(100000 + Math.random() * 900000),
        amount: totals.pay,
        method: methodLabel(method, pay),
        when: now.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        eta: fmtDate(now.getTime() + 4 * 864e5, { weekday: 'long', day: 'numeric', month: 'short' }),
        items: bag.map(i => `${getProduct(i.id).name} (${i.variant}) × ${i.qty}`)
      });
    }, 2000);
  }

  const label = processing ? 'Processing…' : `${error ? 'Retry' : 'Pay'} ${inr(totals.pay)}`;

  return (
    <>
      <button className="link" onClick={() => go('bag')}>← Back to bag</button>
      <h2 className="title">Checkout</h2>
      <div className="two">
        <div>
          <AddressBox />
          <PaymentForm method={method} setMethod={setMethod} pay={pay} setPay={setPay}
            payable={totals.pay} problem={problem} processing={processing} />
        </div>
        <aside className="sum" aria-label="Order summary">
          <PriceSummary totals={totals} coupon={coupon} />
          <div className="hint" role="alert">{error}</div>
          <button className="btn wide" disabled={!!problem || processing} onClick={handlePay}>{label}</button>
        </aside>
      </div>
    </>
  );
}
