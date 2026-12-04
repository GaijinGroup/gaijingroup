import { useEffect, useState } from 'react';
import { Check, Plus, ShoppingBag } from 'lucide-react';
import type { GarageProduct } from '../../data/products';
import type { ProductSize } from '../../lib/cart';
import { formatBRL } from '../../lib/currency';
import { Button } from '../ui/Button';
import { DemoBadge } from '../ui/DemoBadge';
import { ProductArtwork } from './ProductArtwork';
import { SizeSelector } from './SizeSelector';
import './garage.css';

interface ProductCardProps {
  product: GarageProduct;
  onAddToCart: (product: GarageProduct, size: ProductSize) => void;
  onOpenCart: () => void;
}

export function ProductCard({ product, onAddToCart, onOpenCart }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [justAddedSize, setJustAddedSize] = useState<ProductSize | null>(null);

  useEffect(() => {
    if (!justAddedSize) return;
    const timer = window.setTimeout(() => setJustAddedSize(null), 2600);
    return () => window.clearTimeout(timer);
  }, [justAddedSize]);

  const handleAdd = () => {
    if (!selectedSize) {
      setErrorMessage('Selecione um tamanho (P, M, G ou GG) antes de adicionar ao carrinho.');
      return;
    }
    setErrorMessage(null);
    onAddToCart(product, selectedSize);
    setJustAddedSize(selectedSize);
  };

  return (
    <article className="product-card" aria-labelledby={`product-title-${product.id}`}>
      <div className="product-card__visual">
        {product.isDemo && (
          <DemoBadge label="Demonstrativo" tone="gold" className="product-card__badge" />
        )}
        <span className="product-card__code">{product.code}</span>
        <ProductArtwork artworkId={product.artworkId} productName={product.name} />
      </div>

      <div className="product-card__body">
        <div>
          <p className="product-card__spec">
            {product.edition} · {product.colorway}
          </p>
          <div className="product-card__head" style={{ marginTop: '4px' }}>
            <h3 id={`product-title-${product.id}`} className="product-card__name">
              {product.name}
            </h3>
            <span className="product-card__price" aria-label={`Valor demonstrativo ${formatBRL(product.priceCents)}`}>
              {formatBRL(product.priceCents)}
            </span>
          </div>
        </div>

        <p className="product-card__desc">{product.description}</p>
        <p className="product-card__spec">{product.specLine}</p>

        <SizeSelector
          productName={product.name}
          availableSizes={product.availableSizes}
          selectedSize={selectedSize}
          onSelect={(size) => {
            setSelectedSize(size);
            setErrorMessage(null);
          }}
        />

        {errorMessage && (
          <p className="size-feedback" role="alert">
            {errorMessage}
          </p>
        )}

        {justAddedSize && (
          <p className="size-feedback size-feedback--success" role="status">
            Adicionado ao carrinho: {product.name} (Tam. {justAddedSize}).{' '}
            <button
              type="button"
              onClick={onOpenCart}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--accent-gold)',
                textDecoration: 'underline',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Ver carrinho
            </button>
          </p>
        )}

        <Button
          variant={selectedSize ? 'primary' : 'secondary'}
          fullWidth
          onClick={handleAdd}
          aria-describedby={errorMessage ? undefined : undefined}
        >
          {justAddedSize ? (
            <>
              <Check size={17} aria-hidden="true" />
              Adicionado (Tam. {justAddedSize})
            </>
          ) : selectedSize ? (
            <>
              <ShoppingBag size={17} aria-hidden="true" />
              Adicionar ao carrinho · {selectedSize}
            </>
          ) : (
            <>
              <Plus size={17} aria-hidden="true" />
              Adicionar ao carrinho
            </>
          )}
        </Button>
      </div>
    </article>
  );
}
