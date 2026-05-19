import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const [form, setForm] = useState({ country: '', city: '', area: '', postalCode: '', addressLine: '', paymentMethod: 'Cash on Delivery' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <main className="px-6 py-10 lg:px-10">
      <div className="grid gap-10 xl:grid-cols-[1.4fr_0.9fr]">
        <section className="space-y-8 rounded-[2rem] bg-white p-8 shadow-soft">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.4em] text-accent">Checkout</p>
            <h1 className="text-3xl font-semibold text-charcoal">Shipping and payment</h1>
          </div>
          <form className="grid gap-5 sm:grid-cols-2">
            {['country', 'city', 'area', 'postalCode', 'addressLine'].map((field) => (
              <label key={field} className="space-y-2 text-sm text-charcoal/80">
                <span className="uppercase tracking-[0.2em] text-charcoal/50">{field.replace(/([A-Z])/g, ' $1')}</span>
                <input
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  className="w-full rounded-3xl border border-gray-200 bg-mist px-4 py-4 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </label>
            ))}
            <div className="sm:col-span-2 space-y-3">
              <span className="uppercase tracking-[0.2em] text-charcoal/50">Payment method</span>
              <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange} className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-4 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20">
                <option>Cash on Delivery</option>
                <option>Stripe</option>
              </select>
            </div>
          </form>
          <div className="space-y-4 rounded-3xl border border-gray-200 bg-mist p-6">
            <h2 className="text-lg font-semibold text-charcoal">Order summary</h2>
            <div className="space-y-3 text-sm text-charcoal/70">
              <div className="flex justify-between"><span>Items</span><span>{items.length}</span></div>
              <div className="flex justify-between"><span>Subtotal</span><span>${totalAmount.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>$12.00</span></div>
              <div className="flex justify-between font-semibold text-charcoal"><span>Total</span><span>${(totalAmount + 12).toFixed(2)}</span></div>
            </div>
          </div>
          <Link to="/" className="inline-flex w-full items-center justify-center rounded-full bg-charcoal px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black">
            Confirm order
          </Link>
        </section>

        <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
          <h2 className="text-xl font-semibold text-charcoal">Your cart</h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="rounded-3xl border border-gray-200 bg-mist p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-charcoal">{item.title}</p>
                    <p className="text-sm text-charcoal/70">{item.quantity} × ${item.price}</p>
                  </div>
                  <p className="font-semibold text-charcoal">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Checkout;
