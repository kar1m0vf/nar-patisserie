import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import { HeartIcon } from './HeartIcon';

export function ProductCard({ product, isFavorite = false, onToggleFavorite }) {
  const { addToCart } = useCart();
  const productLink = `/product/${product.id}`;

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" referrerPolicy="no-referrer" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {onToggleFavorite && (
          <button
            className={`favorite-btn${isFavorite ? ' active' : ''}`}
            type="button"
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            onClick={() => onToggleFavorite(product.id)}
          >
            <HeartIcon />
          </button>
        )}
      </div>

      <div className="product-content">
        <div className="product-meta">
          <span className="product-category">{product.categoryName}</span>
          {product.weight && <span>{product.weight}</span>}
        </div>

        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className="product-footer">
          <strong>{formatPrice(product.price)}</strong>
          <div className="product-actions">
            <Link className="btn btn-small btn-secondary" to={productLink}>Details</Link>
            <button
              className="btn btn-small"
              type="button"
              onClick={() => addToCart(product.id)}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
