import { inr, FREE_DELIVERY_MIN } from '../utils/money';

// Used on the bag AND checkout screens, so the numbers can never disagree.
export default function PriceSummary({ totals, coupon }) {
  const saved = totals.disc + totals.cd;
  return (
    <>
      <h3>Price details</h3>
      <div className="srow"><span>Total MRP</span><span>{inr(totals.mrp)}</span></div>
      <div className="srow neg"><span>Discount</span><span>− {inr(totals.disc)}</span></div>
      {totals.cd > 0 && <div className="srow neg"><span>Coupon ({coupon})</span><span>− {inr(totals.cd)}</span></div>}
      <div className="srow"><span>Delivery</span><span>{totals.delivery ? inr(totals.delivery) : 'Free'}</span></div>
      <div className="srow total"><span>Amount payable</span><span>{inr(totals.pay)}</span></div>
      {saved > 0 && <div className="save">You're saving {inr(saved)} on this order</div>}
      {totals.delivery > 0 && <div className="nudge">Add {inr(FREE_DELIVERY_MIN - totals.sell)} more for free delivery</div>}
    </>
  );
}
