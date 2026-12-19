import { useShop } from '../context/ShopContext';
import { getProduct, inr } from '../utils/money';

export default function BagLine({ item, index }) {
  const { changeQty, changeVariant, removeLine } = useShop();
  const p = getProduct(item.id);
  return (
    <div className="line">
      <div className="art" style={{ background: p.color }} aria-hidden="true">{p.emoji}</div>
      <div>
        <h3>{p.name}</h3>
        <small>{p.brand}</small>
        <div><strong>{inr(p.price * item.qty)}</strong> <s>{inr(p.mrp * item.qty)}</s></div>
        <div className="ctrl">
          <select value={item.variant} onChange={e => changeVariant(index, e.target.value)} aria-label={`Change option for ${p.name}`}>
            {p.variants.map(v => <option key={v}>{v}</option>)}
          </select>
          <div className="step">
            <button onClick={() => changeQty(index, -1)} aria-label="Decrease quantity">−</button>
            <span aria-live="polite">{item.qty}</span>
            <button onClick={() => changeQty(index, 1)} aria-label="Increase quantity">+</button>
          </div>
          <button className="link" onClick={() => removeLine(index)}>Remove</button>
        </div>
      </div>
    </div>
  );
}
