import { useShop } from '../context/ShopContext';
import { STORE } from '../config';

export default function Header({ go }) {
  const { totals } = useShop();
  return (
    <header>
      <button className="logo" onClick={() => go('list')} aria-label={`${STORE.name} home`}>{STORE.name}</button>
      <button className="bagbtn" onClick={() => go('bag')} aria-label={`Open bag, ${totals.count} items`}>
        🛰️ Bag <b>{totals.count}</b>
      </button>
    </header>
  );
}
