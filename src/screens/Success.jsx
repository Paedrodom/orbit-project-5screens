import { inr } from '../utils/money';

export default function Success({ order, onDone }) {
  return (
    <div className="ok">
      <div className="stamp" aria-hidden="true">✓</div>
      <h2>Order placed!</h2>
      <p>Thanks. Your junk is on its way.</p>
      <div className="box">
        <div className="srow"><span>Order ID</span><b>{order.id}</b></div>
        <div className="srow"><span>Amount paid</span><b>{inr(order.amount)}</b></div>
        <div className="srow"><span>Payment method</span><b>{order.method}</b></div>
        <div className="srow"><span>Placed on</span><b>{order.when}</b></div>
        <div className="srow"><span>Arrives by</span><b>{order.eta}</b></div>
        <hr />
        <b>Items</b>
        <ul>{order.items.map(i => <li key={i}>{i}</li>)}</ul>
      </div>
      <button className="btn" onClick={onDone}>Continue shopping</button>
    </div>
  );
}
