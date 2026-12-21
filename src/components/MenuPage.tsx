import { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS } from '../data/menu';
import type { CartItem, MenuCategoryId, MenuItem } from '../types';
import { FreshImage } from './FreshImage';

interface MenuPageProps {
  activeCategory: MenuCategoryId;
  onCategoryChange: (cat: MenuCategoryId) => void;
  cartItems: CartItem[];
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
  onDecrementDefault: (itemId: string) => void;
  onOpenCart: () => void;
}

export function MenuPage({
  activeCategory,
  onCategoryChange,
  cartItems,
  onSelectItem,
  onQuickAdd,
  onDecrementDefault,
  onOpenCart,
}: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q)) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const itemCountMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const ci of cartItems) {
      map.set(ci.item.id, (map.get(ci.item.id) ?? 0) + ci.quantity);
    }
    return map;
  }, [cartItems]);

  const totalBagCount = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);
  const totalBagPrice = cartItems.reduce((sum, ci) => sum + ci.unitPrice * ci.quantity, 0);

  return (
    <main className="flex-1 bg-surface pb-24">
      {/* Menu Intro Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
              Our Menu
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-on-surface mt-2 text-balance">
              PICK YOUR KIND OF FRESH.
            </h1>
            <p className="font-body text-base sm:text-lg text-on-surface-variant mt-3 text-pretty">
              Every bowl, salad, bottle, and platter is washed, hand-cut, and packed fresh to order
              in Bandra West.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80 relative">
            <Search
              className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fruits, bowls, juices..."
              aria-label="Search menu items"
              className="w-full rounded-full bg-surface-container-lowest border border-outline-variant pl-11 pr-10 py-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="max-w-7xl mx-auto px-6 mt-8">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap gap-2.5"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`rounded-full px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors duration-200 border ${
                    active
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-6 pt-12">
        <div className="flex items-center justify-between mb-8 text-sm text-on-surface-variant font-body">
          <span>
            Showing <strong className="text-on-surface tabular-nums">{filteredItems.length}</strong>{' '}
            fresh {filteredItems.length === 1 ? 'item' : 'items'}
            {activeCategory !== 'all' && (
              <>
                {' '}
                in{' '}
                <strong className="text-on-surface">
                  {CATEGORIES.find((c) => c.id === activeCategory)?.label}
                </strong>
              </>
            )}
          </span>
          <span className="hidden sm:inline">Free delivery on orders above ₹499</span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-3xl bg-surface-container-low border border-outline-variant p-12 text-center">
            <h2 className="font-headline font-semibold text-2xl text-on-surface">
              No matching fresh items found
            </h2>
            <p className="font-body text-sm text-on-surface-variant mt-2">
              Try a different fruit or switch back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('all');
              }}
              className="mt-6 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-sm font-semibold hover:bg-primary-container cursor-pointer transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => {
              const countInBag = itemCountMap.get(item.id) ?? 0;
              return (
                <article
                  key={item.id}
                  className="group bg-surface-container-lowest rounded-3xl border border-outline-variant overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="aspect-[4/3] w-full overflow-hidden bg-surface-container cursor-pointer block"
                  >
                    <FreshImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-xs font-label text-on-surface-variant">
                        <span className="uppercase tracking-wider">{item.categoryLabel}</span>
                        {item.tag && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-primary font-semibold">{item.tag}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="text-left font-headline font-semibold text-xl text-on-surface hover:text-primary cursor-pointer transition-colors"
                        >
                          {item.name}
                        </button>
                        <span className="font-mono text-base font-semibold text-primary tabular-nums shrink-0">
                          ₹{item.price}
                        </span>
                      </div>

                      <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                        {item.description}
                      </p>
                      <p className="font-body text-xs text-outline">{item.servingInfo}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant/60">
                      <button
                        type="button"
                        onClick={() => onSelectItem(item)}
                        className="font-label text-xs font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors"
                      >
                        Customize
                      </button>

                      {countInBag > 0 ? (
                        <div className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-2 py-1">
                          <button
                            type="button"
                            onClick={() => onDecrementDefault(item.id)}
                            aria-label={`Remove one ${item.name}`}
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-primary-container cursor-pointer transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="font-mono text-sm font-semibold tabular-nums min-w-[1.25rem] text-center">
                            {countInBag}
                          </span>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item)}
                            aria-label={`Add one more ${item.name}`}
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-primary-container cursor-pointer transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-low border border-outline-variant px-4 py-2 font-label text-xs font-semibold text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary cursor-pointer transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Add to Bag</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Sticky bottom summary bar when bag has items */}
      {totalBagCount > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-md">
          <button
            type="button"
            onClick={onOpenCart}
            className="w-full rounded-full bg-inverse-surface text-inverse-on-surface px-5 py-3.5 flex items-center justify-between gap-4 shadow-lg cursor-pointer hover:opacity-95 transition-opacity"
          >
            <span className="inline-flex items-center gap-2.5 font-label text-sm font-semibold">
              <ShoppingBag className="w-4 h-4 text-secondary-container" aria-hidden="true" />
              <span className="tabular-nums">
                {totalBagCount} {totalBagCount === 1 ? 'item' : 'items'} in bag
              </span>
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold tabular-nums">
              ₹{totalBagPrice} · View Bag →
            </span>
          </button>
        </div>
      )}
    </main>
  );
}
