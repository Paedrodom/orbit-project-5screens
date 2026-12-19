import { useState } from 'react';
import { useShop } from './context/ShopContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ProductList from './screens/ProductList';
import Bag from './screens/Bag';
import Coupons from './screens/Coupons';
import Checkout from './screens/Checkout';
import Success from './screens/Success';

export default function App() {
  const { bag, clearCart } = useShop();
  const [screen, setScreen] = useState('list');   // list | bag | coupons | checkout | success
  const [order, setOrder] = useState(null);

  const go = s => { setScreen(s); window.scrollTo(0, 0); };
  const onPaid = o => { setOrder(o); go('success'); };
  const onDone = () => { clearCart(); setOrder(null); go('list'); };

  // Nothing to check out? Show the (empty) bag instead.
  const current = screen === 'checkout' && !bag.length ? 'bag' : screen;

  return (
    <>
      <Header go={go} />
      <main>
        {current === 'list' && <ProductList />}
        {current === 'bag' && <Bag go={go} />}
        {current === 'coupons' && <Coupons go={go} />}
        {current === 'checkout' && <Checkout go={go} onPaid={onPaid} />}
        {current === 'success' && order && <Success order={order} onDone={onDone} />}
      </main>
      <Toast />
      <Footer />
    </>
  );
}
