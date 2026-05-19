import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from '../redux/cartSlice.js';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <main className="px-6 py-10 lg:px-10">
      <div className="space-y-8">
        <div className="rounded-[2rem] bg-white p-8 shadow-soft">
          <h1 className="text-3xl font-semibold text-charcoal">Shopping Cart</h1>
          <p className="mt-2 text-sm text-charcoal/70">Review your items and proceed to checkout with secure payment.</p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.8fr_0.8fr]">
          <div className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
            {items.length === 0 ? (
              <div className="space-y-4 text-center">
                <p className="text-lg text-charcoal/70">Your cart is empty.</p>
                <Link to="/shop" className="inline-flex rounded-full border border-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:bg-charcoal hover:text-white">
                  Continue shopping
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex flex-col gap-4 rounded-3xl border border-gray-200 p-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.title} className="h-28 w-28 rounded-3xl object-cover" />
                    <div>
                      <h2 className="text-lg font-semibold text-charcoal">{item.title}</h2>
                      <p className="text-sm text-charcoal/70">Size: {item.selectedSize} • Color: {item.selectedColor}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))} className="rounded-full border border-gray-200 px-3 py-2">-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} className="rounded-full border border-gray-200 px-3 py-2">+</button>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <p className="text-lg font-semibold text-charcoal">${(item.price * item.quantity).toFixed(2)}</p>
                    <button onClick={() => dispatch(removeItem(item.id))} className="text-sm text-red-500 underline">Remove</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
            <h2 className="text-xl font-semibold text-charcoal">Order summary</h2>
            <div className="space-y-4 text-sm text-charcoal/70">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>$12.00</span>
              </div>
              <div className="flex justify-between font-semibold text-charcoal">
                <span>Total</span>
                <span>${(totalAmount + 12).toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout" className="block rounded-full bg-charcoal px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black">
              Proceed to checkout
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Cart;
