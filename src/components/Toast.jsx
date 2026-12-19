import { useEffect } from 'react';
import { useShop } from '../context/ShopContext';

export default function Toast() {
  const { toast, dismissToast } = useShop();

  // Hide the toast 4 seconds after it appears (restarts for each new toast).
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(dismissToast, 4000);
    return () => clearTimeout(t);
  }, [toast, dismissToast]);

  function undo() { toast.undo(); dismissToast(); }

  return (
    <div id="toast" className={toast ? 'show' : ''} role="status" aria-live="polite">
      {toast && toast.msg}
      {toast && toast.undo && <button onClick={undo}>Undo</button>}
    </div>
  );
}
