import { useEffect, useState } from 'react';
import { DEMO_PRODUCTS, type GarageProduct } from '../data/products';
import {
  addItemToCart,
  countCartItems,
  loadPersistedCart,
  persistCart,
  removeCartItem,
  updateCartItemQuantity,
  type CartItem,
  type ProductSize,
} from '../lib/cart';
import { Container } from '../components/ui/Container';
import { DemoBadge } from '../components/ui/DemoBadge';
import { Reveal } from '../components/ui/Reveal';
import { GarageHeader } from '../components/garage/GarageHeader';
import { GarageHero } from '../components/garage/GarageHero';
import { ProductCard } from '../components/garage/ProductCard';
import { CartDrawer } from '../components/garage/CartDrawer';
import { GarageAbout } from '../components/garage/GarageAbout';
import { GarageFooter } from '../components/garage/GarageFooter';

interface GarageProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function Garage({ reducedMotion, onToggleReducedMotion }: GarageProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadPersistedCart());
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    document.title = 'Gaijin Garage — Vestuário Autoral & Cultura Automotiva';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Vista aquilo que te representa. Catálogo demonstrativo da Gaijin Garage: vestuário autoral inspirado na cultura automotiva japonesa e engenharia mecânica.'
      );
    }
  }, []);

  useEffect(() => {
    persistCart(cartItems);
  }, [cartItems]);

  const totalCount = countCartItems(cartItems);

  const handleAddToCart = (product: GarageProduct, size: ProductSize) => {
    setCartItems((prev) =>
      addItemToCart(prev, {
        productId: product.id,
        name: product.name,
        code: product.code,
        size,
        priceCents: product.priceCents,
      })
    );
  };

  const handleUpdateQuantity = (variantKey: string, nextQuantity: number) => {
    setCartItems((prev) => updateCartItemQuantity(prev, variantKey, nextQuantity));
  };

  const handleRemoveItem = (variantKey: string) => {
    setCartItems((prev) => removeCartItem(prev, variantKey));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div data-theme="garage" className="garage-page garage-texture">
      <a href="#catalogo" className="skip-link">
        Pular para o catálogo
      </a>

      <GarageHeader itemCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <GarageHero itemCount={totalCount} onOpenCart={() => setCartOpen(true)} />

        <section
          id="catalogo"
          className="section-pad"
          aria-labelledby="catalog-heading"
        >
          <Container>
            <Reveal>
              <div className="catalog-header">
                <div>
                  <span className="eyebrow">Drop 01 · Catálogo</span>
                  <h2 id="catalog-heading" className="display-h2" style={{ marginTop: '10px' }}>
                    Peças demonstrativas
                  </h2>
                </div>
                <div style={{ maxWidth: '46ch' }}>
                  <DemoBadge label="Produtos e valores para validação" tone="gold" />
                  <p style={{ margin: '8px 0 0', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    Selecione o tamanho desejado antes de adicionar ao carrinho. O resumo final é
                    montado para envio manual pelo WhatsApp.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="catalog-grid">
              {DEMO_PRODUCTS.map((product, idx) => (
                <Reveal key={product.id} delayMs={idx * 70}>
                  <ProductCard
                    product={product}
                    onAddToCart={handleAddToCart}
                    onOpenCart={() => setCartOpen(true)}
                  />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <GarageAbout />
      </main>

      <GarageFooter
        reducedMotion={reducedMotion}
        onToggleReducedMotion={onToggleReducedMotion}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
