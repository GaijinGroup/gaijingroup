import type { ProductSize } from '../../lib/cart';
import './garage.css';

interface SizeSelectorProps {
  productName: string;
  availableSizes: ProductSize[];
  selectedSize: ProductSize | null;
  onSelect: (size: ProductSize) => void;
}

export function SizeSelector({
  productName,
  availableSizes,
  selectedSize,
  onSelect,
}: SizeSelectorProps) {
  return (
    <div className="size-selector">
      <div className="size-selector__label">
        <span>Tamanho</span>
        <span>{selectedSize ? `Selecionado: ${selectedSize}` : 'Escolha antes de adicionar'}</span>
      </div>

      <div
        className="size-selector__options"
        role="radiogroup"
        aria-label={`Tamanhos disponíveis para ${productName}`}
      >
        {availableSizes.map((size) => {
          const checked = selectedSize === size;
          return (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={checked}
              className="size-option-btn"
              onClick={() => onSelect(size)}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
