import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HeartIcon } from '../components/HeartIcon';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { useFavorites } from '../hooks/useFavorites';
import { usePageMeta } from '../hooks/usePageMeta';
import { assetPath } from '../utils/assets';
import { formatPrice } from '../utils/format';

const SIMPLE_RECOMMENDATIONS = [
  {
    name: 'Cappuccino',
    categoryName: 'Drinks',
    price: '4.20 AZN',
    image: assetPath('images/photos/cappuccino.jpg'),
    link: '/product/10'
  },
  {
    name: 'Vanilla Eclair',
    categoryName: 'Pastries',
    price: '3.20 AZN',
    image: assetPath('images/photos/vanilla-eclair.jpg'),
    link: '/product/4'
  },
  {
    name: 'Macaron Assortment',
    categoryName: 'Pastries',
    price: '7.50 AZN',
    image: assetPath('images/photos/macarons.jpg'),
    link: '/product/5'
  }
];

export function ProductDetails() {
  const { id } = useParams();
  const productId = Number(id);
  const product = PRODUCTS.find(item => item.id === productId);
  const { addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [productId]);

  usePageMeta({
    page: 'product',
    title: product ? `Nar Patisserie - ${product.name}` : 'Nar Patisserie',
    description: product
      ? `${product.name}: ${product.description}`
      : 'Nar Patisserie product page.'
  });

  if (!product) {
    return null;
  }

  const isFavorite = favoriteIds.includes(product.id);
  const decreaseQuantity = () => setQuantity(currentQuantity => Math.max(1, currentQuantity - 1));
  const increaseQuantity = () => setQuantity(currentQuantity => Math.min(12, currentQuantity + 1));

  return (
    <main>
      <section className="section product-detail-section">
        <div className="container product-detail-layout">
          <div className="product-detail-media">
            <img src={product.image} alt={product.name} referrerPolicy="no-referrer" />
            {product.badge && <span className="product-badge">{product.badge}</span>}
          </div>

          <div className="product-detail-card">
            <div className="product-detail-heading">
              <div>
                <span className="product-category">{product.categoryName}</span>
                <h2>{product.name}</h2>
              </div>

              <button
                className={`favorite-btn${isFavorite ? ' active' : ''}`}
                type="button"
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                onClick={() => toggleFavorite(product.id)}
              >
                <HeartIcon />
              </button>
            </div>

            <p className="product-detail-description">{product.description}</p>

            <div className="product-detail-facts">
              <div>
                <span>Price</span>
                <strong>{formatPrice(product.price)}</strong>
              </div>
              {product.weight && (
                <div>
                  <span>Format</span>
                  <strong>{product.weight}</strong>
                </div>
              )}
              <div>
                <span>Category</span>
                <strong>{product.categoryName}</strong>
              </div>
            </div>

            <div className="product-purchase-panel">
              <div className="quantity-control" aria-label="Quantity">
                <button type="button" onClick={decreaseQuantity}>&minus;</button>
                <strong>{quantity}</strong>
                <button type="button" onClick={increaseQuantity}>+</button>
              </div>
              <button className="btn btn-primary" type="button" onClick={() => addToCart(product.id, quantity)}>
                Add {formatPrice(product.price * quantity)}
              </button>
            </div>

            <div className="product-detail-list">
              <div>
                <span>Taste</span>
                <p>{product.taste}</p>
              </div>
              <div>
                <span>Ingredients</span>
                <p>{product.ingredients?.join(', ')}</p>
              </div>
              <div>
                <span>Allergens</span>
                <p>{product.allergens}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section recommendations-section">
        <div className="container">
          <div className="section-title row-title">
            <div>
              <p className="eyebrow">Recommended Items</p>
              <h2>Recommended With This Item</h2>
            </div>
            <Link className="text-link" to="/catalog">Back to Catalog</Link>
          </div>

          <div className="product-grid">
            {SIMPLE_RECOMMENDATIONS.map(item => (
              <article className="recommendation-card" key={item.name}>
                <img src={item.image} alt={item.name} />
                <span>{item.categoryName}</span>
                <strong>{item.name}</strong>
                <small>{item.price}</small>
                <Link className="btn btn-small btn-secondary" to={item.link}>Details</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
