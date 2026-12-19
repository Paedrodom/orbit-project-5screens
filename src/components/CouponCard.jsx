import { fmtDate, inr } from '../utils/money';

export default function CouponCard({ coupon: c, result, value, isBest, onApply }) {
  const date = fmtDate(c.exp, { day: 'numeric', month: 'short', year: 'numeric' });
  return (
    <div className={'cp ' + (result.ok ? '' : 'off')}>
      <div>
        <span className="code">{c.code}</span>
        {isBest && <span className="best">Best offer</span>}
        <h3 style={{ fontSize: '1.05rem', marginTop: 6 }}>{c.title}</h3>
        <div>{c.desc} Min order {inr(c.min)}.</div>
        <small>Valid till {date}</small>
        {result.ok ? <div><b>You save {inr(value)}</b></div> : <div className="why">{result.why}</div>}
      </div>
      {result.ok && <button className="btn" onClick={() => onApply(c.code)}>Apply</button>}
    </div>
  );
}
