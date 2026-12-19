import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { useShop } from '../context/ShopContext';

const DEFAULT_ADDR = { name: 'Asha Verma', line: '12 Sector 7, Ambala Cantt, Haryana', pin: '133001' };

export default function AddressBox() {
  const { showToast } = useShop();
  const [addr, setAddr] = useLocalStorage('addr', DEFAULT_ADDR);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(addr);

  function startEdit() { setDraft(addr); setEditing(true); }
  function save() {
    if (draft.name.trim().length < 2 || draft.line.trim().length < 6 || !/^\d{6}$/.test(draft.pin)) {
      return showToast('Check the name, address and a 6-digit pincode.');
    }
    setAddr(draft); setEditing(false);
  }
  const set = field => e => setDraft({ ...draft, [field]: e.target.value });

  return (
    <section className="box">
      <h3>Delivery address</h3>
      {editing ? (
        <>
          <label className="fld">Full name<input value={draft.name} onChange={set('name')} /></label>
          <label className="fld">Address<input value={draft.line} onChange={set('line')} /></label>
          <label className="fld">Pincode<input value={draft.pin} onChange={set('pin')} inputMode="numeric" maxLength={6} /></label>
          <button className="btn" onClick={save}>Save address</button>
          <button className="link" onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <p><b>{addr.name}</b><br />{addr.line}<br />{addr.pin}</p>
          <button className="btn ghost" onClick={startEdit}>Change or add new</button>
        </>
      )}
    </section>
  );
}
