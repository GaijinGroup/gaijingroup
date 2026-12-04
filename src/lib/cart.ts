export type ProductSize = 'P' | 'M' | 'G' | 'GG';

export interface CartItem {
  variantKey: string; // `${productId}::${size}`
  productId: string;
  name: string;
  code: string;
  size: ProductSize;
  priceCents: number;
  quantity: number;
}

export interface AddToCartInput {
  productId: string;
  name: string;
  code: string;
  size: ProductSize;
  priceCents: number;
}

const STORAGE_KEY = 'gaijin_garage_cart_v1';

export function makeVariantKey(productId: string, size: ProductSize): string {
  return `${productId}::${size}`;
}

export function addItemToCart(items: CartItem[], input: AddToCartInput): CartItem[] {
  const variantKey = makeVariantKey(input.productId, input.size);
  const existingIndex = items.findIndex((item) => item.variantKey === variantKey);

  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
    );
  }

  return [
    ...items,
    {
      variantKey,
      productId: input.productId,
      name: input.name,
      code: input.code,
      size: input.size,
      priceCents: Math.round(input.priceCents),
      quantity: 1,
    },
  ];
}

export function updateCartItemQuantity(
  items: CartItem[],
  variantKey: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return items.filter((item) => item.variantKey !== variantKey);
  }

  return items.map((item) =>
    item.variantKey === variantKey
      ? { ...item, quantity: Math.min(99, Math.floor(nextQuantity)) }
      : item
  );
}

export function removeCartItem(items: CartItem[], variantKey: string): CartItem[] {
  return items.filter((item) => item.variantKey !== variantKey);
}

export function calculateSubtotalCents(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + Math.round(item.priceCents) * item.quantity, 0);
}

export function countCartItems(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + item.quantity, 0);
}

export function loadPersistedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        typeof entry === 'object' &&
        entry !== null &&
        typeof (entry as CartItem).variantKey === 'string' &&
        typeof (entry as CartItem).productId === 'string' &&
        typeof (entry as CartItem).name === 'string' &&
        typeof (entry as CartItem).size === 'string' &&
        typeof (entry as CartItem).priceCents === 'number' &&
        typeof (entry as CartItem).quantity === 'number' &&
        (entry as CartItem).quantity > 0
    );
  } catch {
    return [];
  }
}

export function persistCart(items: CartItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private browsing restrictions gracefully
  }
}
