import { ALL_BANKS, BANKS, cardBrand } from '../utils/payment';
import { COD_LIMIT } from '../utils/money';

const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm'];

export default function PaymentForm({ method, setMethod, pay, setPay, payable, problem, processing }) {
  const set = field => value => setPay({ ...pay, [field]: value });
  const codBlocked = payable >= COD_LIMIT;
  const brand = cardBrand(pay.cno);

  const Tab = ({ id, label, disabled }) => (
    <button className={'chip ' + (method === id ? 'on' : '')} disabled={disabled} aria-pressed={method === id}
      title={disabled ? 'Only for orders under ₹5,000' : undefined} onClick={() => setMethod(id)}>{label}</button>
  );

  return (
    <section className="box">
      <h3>Payment method</h3>
      <div className="tabs">
        <Tab id="upi" label="UPI" /><Tab id="card" label="Card" />
        <Tab id="nb" label="Net banking" /><Tab id="cod" label="Cash on delivery" disabled={codBlocked} />
      </div>

      {method === 'upi' && (
        <>
          <div className="tabs">
            {UPI_APPS.map(a => (
              <button key={a} className={'chip ' + (pay.app === a ? 'on' : '')} aria-pressed={pay.app === a}
                onClick={() => setPay({ ...pay, app: a, upi: '' })}>{a}</button>
            ))}
          </div>
          <label className="fld">Or enter your UPI ID
            <input value={pay.upi} placeholder="name@bank" autoComplete="off"
              onChange={e => setPay({ ...pay, upi: e.target.value.trim(), app: '' })} />
          </label>
        </>
      )}

      {method === 'card' && (
        <>
          <p className="lock">Demo only. Please don't type a real card number.</p>
          <label className="fld">Card number {brand && <span>({brand})</span>}
            <input value={pay.cno} inputMode="numeric" placeholder="1234 5678 9012 3456" maxLength={19} autoComplete="off"
              onChange={e => set('cno')(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '))} />
          </label>
          <div className="f2">
            <label className="fld">Expiry (MM/YY)
              <input value={pay.exp} inputMode="numeric" placeholder="08/29" maxLength={5}
                onChange={e => {
                  let d = e.target.value.replace(/\D/g, '').slice(0, 4);
                  if (d.length > 2) d = d.slice(0, 2) + '/' + d.slice(2);
                  set('exp')(d);
                }} />
            </label>
            <label className="fld">CVV
              <input value={pay.cvv} type="password" inputMode="numeric" maxLength={3} autoComplete="off"
                onChange={e => set('cvv')(e.target.value.replace(/\D/g, '').slice(0, 3))} />
            </label>
          </div>
          <label className="fld">Name on card
            <input value={pay.cname} autoComplete="off" onChange={e => set('cname')(e.target.value)} />
          </label>
        </>
      )}

      {method === 'nb' && (
        <>
          <div className="tabs">
            {BANKS.map(b => (
              <button key={b} className={'chip ' + (pay.bank === b ? 'on' : '')} aria-pressed={pay.bank === b}
                onClick={() => set('bank')(b)}>{b}</button>
            ))}
          </div>
          <label className="fld">Or pick from all banks
            <select value={pay.bank} onChange={e => set('bank')(e.target.value)}>
              <option value="">Select your bank</option>
              {ALL_BANKS.map(b => <option key={b}>{b}</option>)}
            </select>
          </label>
        </>
      )}

      {method === 'cod' && <p>Pay the full amount in cash when your order arrives.</p>}

      <div className="hint" role="alert">{processing ? '' : problem}</div>
      <div className="lock">🔒 This is a mock checkout. No real payment is made.</div>
    </section>
  );
}
