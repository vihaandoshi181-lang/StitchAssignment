import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ItemDetailModal } from './components/ItemDetailModal';
import { MenuPage } from './components/MenuPage';
import type { AddonOption, CartItem, MenuCategoryId, MenuItem, PageRoute, SizeOption } from './types';

const CART_STORAGE_KEY = 'thee-fruit-corner-bag-v1';

function buildCartKey(itemId: string, sizeId: string, addonIds: string[], notes: string) {
  const sortedAddons = [...addonIds].sort().join(',');
  return `${itemId}__${sizeId}__${sortedAddons}__${notes.toLowerCase()}`;
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleNavigate = useCallback((targetRoute: PageRoute, hash?: string) => {
    setRoute(targetRoute);
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleGoToMenu = useCallback((category: MenuCategoryId = 'all') => {
    setActiveCategory(category);
    setRoute('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (
      item: MenuItem,
      size: SizeOption,
      addons: AddonOption[],
      notes: string,
      quantity: number
    ) => {
      const addonIds = addons.map((a) => a.id);
      const cartKey = buildCartKey(item.id, size.id, addonIds, notes);
      const unitPrice =
        item.price + size.priceDelta + addons.reduce((sum, a) => sum + a.price, 0);

      setCartItems((prev) => {
        const existingIndex = prev.findIndex((ci) => ci.cartKey === cartKey);
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + quantity,
          };
          return next;
        }
        return [...prev, { cartKey, item, size, addons, notes, quantity, unitPrice }];
      });

      showToast(`Added ${item.name} to your bag`);
    },
    [showToast]
  );

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      handleAddToCart(item, item.sizes[0], [], '', 1);
    },
    [handleAddToCart]
  );

  const handleDecrementDefault = useCallback((itemId: string) => {
    setCartItems((prev) => {
      // Find the last added variant for this itemId
      let targetIdx = -1;
      for (let i = prev.length - 1; i >= 0; i--) {
        if (prev[i].item.id === itemId) {
          targetIdx = i;
          break;
        }
      }
      if (targetIdx === -1) return prev;
      const target = prev[targetIdx];
      if (target.quantity <= 1) {
        return prev.filter((_, idx) => idx !== targetIdx);
      }
      const next = [...prev];
      next[targetIdx] = { ...target, quantity: target.quantity - 1 };
      return next;
    });
  }, []);

  const handleUpdateQty = useCallback((cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((ci) =>
          ci.cartKey === cartKey ? { ...ci, quantity: ci.quantity + delta } : ci
        )
        .filter((ci) => ci.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <CustomCursor />

      <Header
        route={route}
        cartCount={cartCount}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
      />

      {route === 'home' ? (
        <HomePage
          onGoToMenu={handleGoToMenu}
          onSelectItem={setSelectedItem}
          onQuickAdd={handleQuickAdd}
        />
      ) : (
        <MenuPage
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          cartItems={cartItems}
          onSelectItem={setSelectedItem}
          onQuickAdd={handleQuickAdd}
          onDecrementDefault={handleDecrementDefault}
          onOpenCart={() => setCartOpen(true)}
        />
      )}

      <Footer onNavigate={handleNavigate} />

      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseMenu={() => handleGoToMenu('all')}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 right-4 sm:right-6 z-50 rounded-full bg-inverse-surface text-inverse-on-surface px-4 py-2.5 flex items-center gap-2 text-sm font-label font-semibold shadow-lg pointer-events-none"
        >
          <Check className="w-4 h-4 text-secondary-container" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
