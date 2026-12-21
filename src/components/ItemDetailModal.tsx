import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import type { AddonOption, MenuItem, SizeOption } from '../types';
import { FreshImage } from './FreshImage';

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    size: SizeOption,
    addons: AddonOption[],
    notes: string,
    quantity: number
  ) => void;
}

export function ItemDetailModal({ item, onClose, onAddToCart }: ItemDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      setSelectedSize(item.sizes[0]);
      setSelectedAddonIds([]);
      setNotes('');
      setQuantity(1);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item || !selectedSize) return null;

  const chosenAddons = item.addons.filter((a) => selectedAddonIds.includes(a.id));
  const addonsTotal = chosenAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + selectedSize.priceDelta + addonsTotal;
  const totalPrice = unitPrice * quantity;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] bg-surface-container-lowest rounded-3xl border border-outline-variant overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative h-56 sm:h-64 shrink-0 bg-surface-container overflow-hidden">
          <FreshImage
            src={item.image}
            alt={item.name}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/95 border border-outline-variant text-on-surface flex items-center justify-center hover:bg-surface-container-low cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Customization Area */}
        <div className="overflow-y-auto p-6 sm:p-8 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-label text-on-surface-variant">
              <span className="uppercase tracking-wider">{item.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.servingInfo}</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 mt-1.5">
              <h2
                id="item-modal-title"
                className="font-headline font-semibold text-2xl sm:text-3xl text-on-surface"
              >
                {item.name}
              </h2>
              <span className="font-mono text-xl font-semibold text-primary tabular-nums shrink-0">
                ₹{item.price}
              </span>
            </div>
            <p className="font-body text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
              {item.description}
            </p>
            <p className="font-body text-xs text-outline mt-2">
              Ingredients: {item.ingredients.join(' · ')}
            </p>
          </div>

          {/* Size / Portion */}
          <div className="border-t border-outline-variant/60 pt-5">
            <h3 className="font-title font-semibold text-sm text-on-surface mb-3">
              Choose Size
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {item.sizes.map((size) => {
                const active = selectedSize.id === size.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-2xl border p-3.5 text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      active
                        ? 'border-primary bg-surface-container-low text-on-surface'
                        : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-outline'
                    }`}
                  >
                    <span className="font-label text-sm font-semibold">{size.label}</span>
                    <span className="font-mono text-xs font-medium text-primary tabular-nums">
                      {size.priceDelta === 0 ? 'Included' : `+₹${size.priceDelta}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Add-ons */}
          {item.addons.length > 0 && (
            <div className="border-t border-outline-variant/60 pt-5">
              <h3 className="font-title font-semibold text-sm text-on-surface mb-3">
                Optional Fresh Add-ons
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.addons.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`rounded-2xl border px-3.5 py-3 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        checked
                          ? 'border-primary bg-secondary-container/40 text-on-surface'
                          : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-outline'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 font-body text-sm">
                        <span
                          className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-primary border-primary text-on-primary'
                              : 'border-outline'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                        </span>
                        <span>{addon.label}</span>
                      </span>
                      <span className="font-mono text-xs text-primary tabular-nums">
                        +₹{addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Prep Note */}
          <div className="border-t border-outline-variant/60 pt-5">
            <label
              htmlFor="item-notes"
              className="block font-title font-semibold text-sm text-on-surface mb-2"
            >
              Special Request (Optional)
            </label>
            <input
              id="item-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. No papaya, extra lime on the side, less chilled..."
              className="w-full rounded-2xl bg-surface-container-low/60 border border-outline-variant px-4 py-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="p-5 sm:px-8 border-t border-outline-variant bg-surface flex items-center justify-between gap-4 shrink-0">
          <div className="inline-flex items-center gap-3 rounded-full bg-surface-container-low border border-outline-variant px-2 py-1.5">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer transition-colors"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-sm font-semibold text-on-surface tabular-nums min-w-[1.5rem] text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(item, selectedSize, chosenAddons, notes.trim(), quantity);
              onClose();
            }}
            className="flex-1 sm:flex-initial rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-sm font-semibold hover:bg-primary-container cursor-pointer transition-colors whitespace-nowrap tabular-nums"
          >
            Add to Bag · ₹{totalPrice}
          </button>
        </div>
      </div>
    </div>
  );
}
