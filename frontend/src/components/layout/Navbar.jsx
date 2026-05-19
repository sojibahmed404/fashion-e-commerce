import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HiOutlineMenu, HiOutlineX, HiOutlineShoppingBag, HiOutlineUserCircle } from 'react-icons/hi';
import { useSelector } from 'react-redux';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Dashboard', to: '/dashboard' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const cartQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-semibold tracking-[0.15em] text-charcoal">
          AURELIA
        </Link>

        <nav className={`absolute left-0 right-0 top-full bg-white/95 transition-all duration-300 md:static md:block ${open ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:gap-8 md:p-0">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm font-medium uppercase tracking-[0.18em] transition-colors ${
                      isActive ? 'text-accent' : 'text-charcoal/80 hover:text-charcoal'
                    }`
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <Link to="/cart" className="relative inline-flex items-center gap-2 text-charcoal/90 hover:text-charcoal">
            <HiOutlineShoppingBag className="h-6 w-6" />
            {cartQuantity > 0 && (
              <span className="absolute -right-2 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] text-white">
                {cartQuantity}
              </span>
            )}
          </Link>

          <Link to="/login" className="inline-flex items-center gap-2 text-charcoal/90 hover:text-charcoal">
            <HiOutlineUserCircle className="h-6 w-6" />
          </Link>

          <button
            type="button"
            className="md:hidden text-charcoal/80 hover:text-charcoal"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {open ? <HiOutlineX className="h-6 w-6" /> : <HiOutlineMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
