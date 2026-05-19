import { useEffect, useState } from 'react';
import ProductCard from '../components/ui/ProductCard.jsx';
import api from '../services/api.js';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { data } = await api.get('/products', { params: { page, limit: 12 } });
        setProducts(data.products);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [page]);

  return (
    <main className="space-y-10 px-6 py-10 lg:px-10">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-accent">Shop</p>
          <h1 className="text-4xl font-semibold text-charcoal">Refined essentials for modern silhouettes.</h1>
        </div>
        <div className="grid gap-3 sm:grid-cols-[200px_160px]">
          <select className="rounded-full border border-gray-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-accent focus:ring-2 focus:ring-accent/20">
            <option>Sort by</option>
            <option value="latest">Latest</option>
            <option value="price-asc">Price low to high</option>
            <option value="price-desc">Price high to low</option>
          </select>
          <button className="rounded-full border border-gray-200 px-4 py-3 text-sm transition hover:border-accent hover:text-accent">
            Filters
          </button>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-96 animate-pulse rounded-3xl bg-gray-100" />
            ))
          : products.map((product) => <ProductCard key={product._id} product={product} />)}
      </section>

      <div className="flex items-center justify-center gap-4 pt-6">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          className="rounded-full border border-gray-200 px-5 py-3 text-sm transition hover:border-accent hover:text-accent"
        >
          Prev
        </button>
        <span className="text-sm text-charcoal/70">Page {page}</span>
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="rounded-full border border-gray-200 px-5 py-3 text-sm transition hover:border-accent hover:text-accent"
        >
          Next
        </button>
      </div>
    </main>
  );
};

export default Shop;
