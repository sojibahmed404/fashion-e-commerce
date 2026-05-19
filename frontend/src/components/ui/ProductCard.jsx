import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AiOutlineHeart, AiFillStar } from 'react-icons/ai';

const ProductCard = ({ product }) => {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-soft transition-all duration-300"
    >
      <Link to={`/product/${product._id}`} className="block overflow-hidden">
        <img
          src={product.images?.[0] || '/placeholder.png'}
          alt={product.title}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </Link>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-[0.2em] text-charcoal/50">{product.brand}</p>
          <button className="rounded-full border border-gray-200 p-2 text-charcoal/70 transition hover:bg-accent hover:text-white">
            <AiOutlineHeart />
          </button>
        </div>
        <Link to={`/product/${product._id}`} className="block text-lg font-semibold text-charcoal">{product.title}</Link>
        <p className="text-sm text-charcoal/70 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="text-xl font-semibold text-charcoal">${product.discountPrice || product.price}</span>
            {product.discountPrice && <span className="ml-2 text-sm text-gray-500 line-through">${product.price}</span>}
          </div>
          <div className="flex items-center gap-1 text-sm text-accent">
            <AiFillStar />
            <span>{product.ratings?.toFixed(1) || '0.0'}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-charcoal/60">
          {product.sizes?.slice(0, 4).map((size) => (
            <span key={size} className="rounded-full border border-gray-200 px-3 py-1">{size}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
