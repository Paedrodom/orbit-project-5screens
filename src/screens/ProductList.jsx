import { useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { discountPct } from '../utils/money';
import ProductCard from '../components/ProductCard';
import { STORE } from '../config';

const CATEGORIES = ['All', ...new Set(PRODUCTS.map(p => p.cat))];
const SORTERS = {
  lo: (a, b) => a.price - b.price,
  hi: (a, b) => b.price - a.price,
  off: (a, b) => discountPct(b) - discountPct(a)
};

export default function ProductList() {
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('');
  const [query, setQuery] = useState('');

  // Pretend we are fetching products, so the skeleton loader has something to do.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = PRODUCTS.filter(p =>
      (cat === 'All' || p.cat === cat) &&
      (!q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)));
    return SORTERS[sort] ? [...filtered].sort(SORTERS[sort]) : filtered;
  }, [cat, sort, query]);

  return (
    <>
      <section className="hero">
        <h1>{STORE.headline[0]}<br />{STORE.headline[1]}</h1>
        <p>{STORE.intro}</p>
      </section>
      <div className="bar">
        <div className="chips">
          {CATEGORIES.map(c => (
            <button key={c} className={'chip ' + (c === cat ? 'on' : '')} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <label>Sort by{' '}
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="">Featured</option>
            <option value="lo">Price: low to high</option>
            <option value="hi">Price: high to low</option>
            <option value="off">Biggest discount</option>
          </select>
        </label>
      </div>
      <input className="search" type="search" value={query} onChange={e => setQuery(e.target.value)}
        placeholder="Search by name or brand" aria-label="Search products" />
      {!loading && items.length === 0 && (
        <div className="empty"><div className="big">🔭</div><h2>Nothing matches "{query}"</h2>
          <p>Try a shorter word, or clear the search.</p>
          <button className="btn" onClick={() => { setQuery(''); setCat('All'); }}>Clear search</button></div>
      )}
      <div className="grid">
        {loading
          ? Array.from({ length: 8 }, (_, i) => <div className="skel" key={i} />)
          : items.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
