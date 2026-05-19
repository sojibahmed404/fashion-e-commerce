import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ui/ProductCard.jsx';

const heroProducts = [
  { _id: '1', title: 'Silk Drip Overshirt', brand: 'AURELIA', description: 'Minimal contour tailoring for the modern wardrobe.', price: 178, images: ['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80'], sizes: ['S','M','L'], ratings: 4.8 },
  { _id: '2', title: 'Sculpted Cargo Trousers', brand: 'AURELIA', description: 'Clean lines and luxurious texture.', price: 142, images: ['https://images.unsplash.com/photo-1520975698515-6b830c1d8850?auto=format&fit=crop&w=1200&q=80'], sizes: ['M','L','XL'], ratings: 4.6 },
];

const Home = () => {
  return (
    <main className="space-y-16 px-6 py-10 lg:px-10">
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
        <div className="space-y-6">
          <span className="text-sm uppercase tracking-[0.4em] text-accent">New luxury drop</span>
          <h1 className="max-w-2xl text-5xl font-semibold leading-tight tracking-tight text-charcoal lg:text-6xl">
            Minimal silhouettes designed for timeless style.
          </h1>
          <p className="max-w-xl text-sm text-charcoal/70 sm:text-base">
            A fashion-forward e-commerce experience built for modern wardrobes, premium comfort, and effortless everyday luxury.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link to="/shop" className="inline-flex items-center justify-center rounded-full bg-charcoal px-8 py-4 text-sm font-semibold text-white transition hover:bg-black">
              Shop Collection
            </Link>
            <a href="#featured" className="inline-flex items-center justify-center rounded-full border border-charcoal px-8 py-4 text-sm font-semibold text-charcoal transition hover:bg-black hover:text-white">
              Explore Featured
            </a>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {heroProducts.map((product) => (
            <motion.article key={product._id} whileHover={{ scale: 1.01 }} className="rounded-3xl bg-white p-5 shadow-soft">
              <img src={product.images[0]} alt={product.title} className="h-72 w-full rounded-3xl object-cover" />
              <div className="mt-5">
                <p className="text-xs uppercase tracking-[0.3em] text-charcoal/70">{product.brand}</p>
                <h2 className="mt-3 text-xl font-semibold text-charcoal">{product.title}</h2>
                <p className="mt-2 text-sm text-charcoal/70">{product.description}</p>
                <Link to="/product/1" className="mt-4 inline-flex text-sm font-semibold text-accent">View details →</Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="featured" className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-accent">Featured</p>
            <h2 className="text-3xl font-semibold text-charcoal">Best sellers curated for the season</h2>
          </div>
          <Link to="/shop" className="text-sm font-semibold uppercase tracking-[0.25em] text-charcoal/80 transition hover:text-charcoal">
            Browse all styles
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {heroProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        <div className="section-glass rounded-3xl p-8 text-center">
          <span className="text-sm uppercase tracking-[0.4em] text-accent">New arrivals</span>
          <h3 className="mt-4 text-2xl font-semibold text-charcoal">Refined essentials, reimagined.</h3>
          <p className="mt-3 text-sm text-charcoal/70">Discover seasonal highlights with effortless silhouettes and premium performance fabrics.</p>
        </div>
        <div className="section-glass rounded-3xl p-8 text-center">
          <span className="text-sm uppercase tracking-[0.4em] text-accent">Limited edit</span>
          <h3 className="mt-4 text-2xl font-semibold text-charcoal">Luxury craftsmanship in every stitch.</h3>
          <p className="mt-3 text-sm text-charcoal/70">Elevated essentials designed for everyday elegance and maximum wearability.</p>
        </div>
        <div className="section-glass rounded-3xl p-8 text-center">
          <span className="text-sm uppercase tracking-[0.4em] text-accent">Newsletter</span>
          <h3 className="mt-4 text-2xl font-semibold text-charcoal">Stay ahead with curated drops.</h3>
          <p className="mt-3 text-sm text-charcoal/70">Join our newsletter for early access to new collections and VIP offers.</p>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input type="email" placeholder="Your email" className="w-full rounded-full border border-gray-200 bg-white px-5 py-3 text-sm shadow-sm focus:border-accent focus:ring-2 focus:ring-accent/20" />
            <button className="rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition hover:bg-black">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Home;
