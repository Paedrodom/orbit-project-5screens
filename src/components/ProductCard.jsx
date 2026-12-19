import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { discountPct, inr } from '../utils/money';

export default function ProductCard({ product: p }) {
  const { addToBag } = useShop();
  const [variant, setVariant] = useState(p.variants[0]);
  return (
    <article className="card">
      <div className="art" style={{ background: p.color }} aria-hidden="true">
        {p.emoji}<b className="tag">{discountPct(p)}% off</b>
      </div>
      <div className="info">
        <small>{p.brand}</small>
        <h3>{p.name}</h3>
        <div className="pr"><strong>{inr(p.price)}</strong><s>{inr(p.mrp)}</s></div>
        <div className="row">
          <select value={variant} onChange={e => setVariant(e.target.value)} aria-label={`Choose option for ${p.name}`}>
            {p.variants.map(v => <option key={v}>{v}</option>)}
          </select>
          <button className="btn" onClick={() => addToBag(p.id, variant)}>Add</button>
        </div>
      </div>
    </article>
  );
}
