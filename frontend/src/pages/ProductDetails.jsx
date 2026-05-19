import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api.js';
import { addItem } from '../redux/cartSlice.js';
import { motion } from 'framer-motion';

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
const colors = ['Black', 'Sand', 'Ivory', 'Navy'];

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setActiveImage(data.images?.[0] || '');
      } catch (error) {
        console.error(error);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return <div className="min-h-[60vh] p-8">Loading product details…</div>;
  }

  return (
    <main className="px-6 py-10 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-6 rounded-[2rem] bg-white p-6 shadow-soft">
          <img src={activeImage} alt={product.title} className="h-[520px] w-full rounded-[2rem] object-cover" />
          <div className="grid grid-cols-4 gap-4">
            {product.images?.map((image) => (
              <button key={image} onClick={() => setActiveImage(image)} className="overflow-hidden rounded-3xl border border-gray-200">
                <img src={image} alt={product.title} className="h-24 w-full object-cover transition duration-300 hover:scale-105" />
              </button>
            ))}
          </div>
        </section>

        <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.35em] text-accent">{product.brand}</p>
            <h1 className="text-4xl font-semibold text-charcoal">{product.title}</h1>
            <div className="flex items-center gap-4 text-xl font-semibold text-charcoal">
              <span>${product.discountPrice || product.price}</span>
              {product.discountPrice && <span className="text-sm text-gray-500 line-through">${product.price}</span>}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-sm uppercase tracking-[0.35em] text-charcoal/50">Description</h2>
              <p className="mt-3 text-sm leading-7 text-charcoal/75">{product.description}</p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-[0.35em] text-charcoal/50">Size</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${selectedSize === size ? 'border-black bg-charcoal text-white' : 'border-gray-200 bg-white text-charcoal'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-[0.35em] text-charcoal/50">Color</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-full px-4 py-2 text-sm transition ${selectedColor === color ? 'border-black bg-charcoal text-white' : 'border-gray-200 bg-white text-charcoal'}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-3">
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-xl text-charcoal/70">−</button>
                <span className="w-10 text-center text-lg font-semibold">{quantity}</span>
                <button type="button" onClick={() => setQuantity(quantity + 1)} className="text-xl text-charcoal/70">+</button>
              </div>
              <span className="text-sm text-charcoal/70">{product.stockCount} in stock</span>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => dispatch(addItem({
                  id: `${product._id}-${selectedSize}-${selectedColor}`,
                  productId: product._id,
                  title: product.title,
                  image: product.images?.[0],
                  price: product.discountPrice || product.price,
                  selectedSize,
                  selectedColor,
                  quantity,
                }))}
                className="rounded-full bg-charcoal px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black"
              >
                Add to Cart
              </button>
              <button type="button" className="rounded-full border border-gray-200 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:border-accent hover:text-accent">
                Wishlist
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-mist p-6">
            <h3 className="text-sm uppercase tracking-[0.35em] text-charcoal/50">Product details</h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/70">
              <li>Fabric: {product.fabricMaterial || 'Premium blend'}</li>
              <li>SKU: {product.SKU || 'AUR-' + product._id.slice(-6).toUpperCase()}</li>
              <li>Free shipping for orders over $150</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default ProductDetails;
