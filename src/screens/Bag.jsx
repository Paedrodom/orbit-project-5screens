import { useShop } from '../context/ShopContext';
import BagLine from '../components/BagLine';
import PriceSummary from '../components/PriceSummary';

export default function Bag({ go }) {
  const { bag, coupon, totals, removeCoupon } = useShop();

  if (!bag.length) {
    return (
      <div className="empty">
        <div className="big">🌌</div>
        <h2>Your bag is floating empty</h2>
        <p>Nothing in here yet. Go pick up some space junk.</p>
        <button className="btn" onClick={() => go('list')}>Back to shopping</button>
      </div>
    );
  }

  return (
    <>
      <h2 className="title">Your bag ({totals.count})</h2>
      <div className="two">
        <div>{bag.map((item, i) => <BagLine key={item.id + item.variant} item={item} index={i} />)}</div>
        <aside className="sum" aria-label="Price details">
          <PriceSummary totals={totals} coupon={coupon} />
          {coupon ? (
            <div className="applied">
              <span>🎟️ {coupon} applied</span>
              <button className="link" onClick={removeCoupon}>Remove</button>
            </div>
          ) : (
            <button className="btn ghost wide" onClick={() => go('coupons')}>Apply a coupon</button>
          )}
          <button className="btn wide" style={{ marginTop: 12 }} onClick={() => go('checkout')}>Go to checkout</button>
        </aside>
      </div>
    </>
  );
}
