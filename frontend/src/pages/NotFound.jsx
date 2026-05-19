import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-16 text-center">
    <p className="text-sm uppercase tracking-[0.4em] text-accent">404 error</p>
    <h1 className="mt-6 text-6xl font-semibold text-charcoal">Page not found</h1>
    <p className="mt-4 max-w-xl text-sm text-charcoal/70">The page you are searching for may have moved or never existed. Return to the home page or explore the shop.</p>
    <Link to="/" className="mt-8 inline-flex rounded-full bg-charcoal px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black">
      Back to home
    </Link>
  </main>
);

export default NotFound;
