import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, OrderDetails } from '../types';
import { FreshImage } from './FreshImage';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

const DELIVERY_SLOTS = [
  'ASAP (30–40 min)',
  'Morning (7:30–9:00 AM)',
  'Midday (12:30–2:00 PM)',
  'Evening (5:00–7:00 PM)',
];

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [slot, setSlot] = useState(DELIVERY_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI'>('UPI');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('bag');
    }
  }, [open, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, ci) => sum + ci.unitPrice * ci.quantity, 0);
  const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 40;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, 499 - subtotal);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your name, phone number, and delivery address.');
      return;
    }
    setFormError('');
    const orderNum = `TFC-${Math.floor(1000 + Math.random() * 9000)}`;
    const details: OrderDetails = {
      orderId: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      slot,
      paymentMethod,
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setConfirmedOrder(details);
    setStep('confirmed');
    onClearCart();
  };

  const handleCopyWhatsApp = async () => {
    if (!confirmedOrder) return;
    const lines = [
      `Order ${confirmedOrder.orderId} — Thee Fruit Corner`,
      `Name: ${confirmedOrder.customerName}`,
      `Phone: ${confirmedOrder.phone}`,
      `Address: ${confirmedOrder.address}`,
      `Slot: ${confirmedOrder.slot}`,
      `Payment: ${confirmedOrder.paymentMethod === 'UPI' ? 'UPI on Delivery' : 'Cash on Delivery'}`,
      '',
      'Items:',
      ...confirmedOrder.items.map(
        (ci) =>
          `- ${ci.quantity}x ${ci.item.name} (${ci.size.label}) — ₹${ci.unitPrice * ci.quantity}`
      ),
      '',
      `Total: ₹${confirmedOrder.total}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedWhatsApp(true);
      setTimeout(() => setCopiedWhatsApp(false), 2500);
    } catch {
      setCopiedWhatsApp(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-scrim/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Your Fresh Bag"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-surface border-l border-outline-variant flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="h-20 px-6 border-b border-outline-variant flex items-center justify-between gap-4 shrink-0 bg-surface">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-surface-container-low cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-headline font-semibold text-xl text-on-surface">
              {step === 'bag' && 'Your Fresh Bag'}
              {step === 'checkout' && 'Delivery Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag drawer"
            className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="flex flex-col items-center text-center py-6 gap-5">
              <div className="w-14 h-14 rounded-full bg-secondary-container text-secondary flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                  {confirmedOrder.orderId} · {confirmedOrder.placedAt}
                </p>
                <h3 className="font-headline font-semibold text-2xl text-on-surface mt-1">
                  Freshness is on its way.
                </h3>
                <p className="font-body text-sm text-on-surface-variant mt-2 max-w-xs mx-auto leading-relaxed">
                  Thank you, {confirmedOrder.customerName}. We&apos;re preparing your order in our
                  Bandra West kitchen for <strong>{confirmedOrder.slot}</strong>.
                </p>
              </div>

              <div className="w-full rounded-2xl bg-surface-container-low border border-outline-variant p-5 text-left space-y-3">
                <p className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Order Summary
                </p>
                <ul className="space-y-2 text-sm font-body text-on-surface">
                  {confirmedOrder.items.map((ci) => (
                    <li key={ci.cartKey} className="flex justify-between gap-3">
                      <span>
                        {ci.quantity}× {ci.item.name}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        ₹{ci.unitPrice * ci.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-outline-variant/60 pt-3 flex justify-between font-title font-semibold text-on-surface">
                  <span>Total ({confirmedOrder.paymentMethod === 'UPI' ? 'UPI' : 'COD'})</span>
                  <span className="font-mono tabular-nums">₹{confirmedOrder.total}</span>
                </div>
                <p className="text-xs text-on-surface-variant pt-1">
                  Delivering to: {confirmedOrder.address}
                </p>
              </div>

              <div className="w-full flex flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyWhatsApp}
                  className="w-full rounded-full border border-outline-variant bg-surface-container-lowest py-3 font-label text-sm font-semibold text-on-surface hover:bg-surface-container-low inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {copiedWhatsApp ? 'Copied Order Summary!' : 'Copy Summary for WhatsApp'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep('bag');
                    onClose();
                  }}
                  className="w-full rounded-full bg-primary text-on-primary py-3.5 font-label text-sm font-semibold hover:bg-primary-container cursor-pointer transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="flex flex-col gap-5">
              {formError && (
                <div className="rounded-2xl bg-error-container text-on-error-container px-4 py-3 text-sm font-body">
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full rounded-2xl bg-surface-container-lowest border border-outline-variant px-4 py-3 font-body text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5"
                >
                  Phone / WhatsApp Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98204 51120"
                  className="w-full rounded-2xl bg-surface-container-lowest border border-outline-variant px-4 py-3 font-body text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5"
                >
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat, building, street, Bandra West, Mumbai"
                  className="w-full rounded-2xl bg-surface-container-lowest border border-outline-variant px-4 py-3 font-body text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                />
              </div>

              <div>
                <p className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
                  Delivery Window
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DELIVERY_SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`rounded-2xl border px-3 py-2.5 text-left font-label text-xs font-semibold cursor-pointer transition-colors ${
                        slot === s
                          ? 'bg-surface-container-low border-primary text-on-surface'
                          : 'bg-surface-container-lowest border-outline-variant text-on-surface-variant hover:border-outline'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
                  Payment Method
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`rounded-2xl border px-3 py-2.5 font-label text-xs font-semibold cursor-pointer transition-colors ${
                      paymentMethod === 'UPI'
                        ? 'bg-surface-container-low border-primary text-on-surface'
                        : 'bg-surface-container-lowest border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    UPI on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`rounded-2xl border px-3 py-2.5 font-label text-xs font-semibold cursor-pointer transition-colors ${
                      paymentMethod === 'COD'
                        ? 'bg-surface-container-low border-primary text-on-surface'
                        : 'bg-surface-container-lowest border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <div className="w-14 h-14 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-on-surface-variant">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline font-semibold text-xl text-on-surface">
                  Your bag is empty
                </h3>
                <p className="font-body text-sm text-on-surface-variant mt-1 max-w-xs">
                  Add a fresh fruit bowl, cold-pressed juice, or sprouts platter to get started.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseMenu();
                }}
                className="mt-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-sm font-semibold hover:bg-primary-container cursor-pointer transition-colors"
              >
                Explore Our Menu
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {remainingForFree > 0 ? (
                <div className="rounded-2xl bg-secondary-container/60 border border-outline-variant/60 px-4 py-3 text-xs font-body text-on-secondary-container">
                  Add <strong className="font-mono tabular-nums">₹{remainingForFree}</strong> more
                  for free local delivery.
                </div>
              ) : (
                <div className="rounded-2xl bg-secondary-container text-on-secondary-container px-4 py-3 text-xs font-semibold font-body">
                  You unlocked free local delivery!
                </div>
              )}

              <ul className="divide-y divide-outline-variant/60">
                {items.map((ci) => (
                  <li key={ci.cartKey} className="py-4 flex gap-3.5 items-start">
                    <FreshImage
                      src={ci.item.image}
                      alt={ci.item.name}
                      className="w-16 h-16 rounded-2xl object-cover shrink-0 bg-surface-container"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-title font-semibold text-sm text-on-surface leading-snug">
                          {ci.item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(ci.cartKey)}
                          aria-label={`Remove ${ci.item.name}`}
                          className="text-on-surface-variant hover:text-error cursor-pointer shrink-0 p-0.5"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs font-body text-on-surface-variant mt-0.5">
                        {ci.size.label}
                        {ci.addons.length > 0 && ` · ${ci.addons.map((a) => a.label).join(', ')}`}
                      </p>
                      {ci.notes && (
                        <p className="text-xs font-body italic text-outline mt-0.5">
                          &ldquo;{ci.notes}&rdquo;
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-low border border-outline-variant px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(ci.cartKey, -1)}
                            aria-label={`Decrease ${ci.item.name} quantity`}
                            className="w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-surface-container cursor-pointer"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="font-mono text-xs font-semibold tabular-nums min-w-[1.2rem] text-center">
                            {ci.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(ci.cartKey, 1)}
                            aria-label={`Increase ${ci.item.name} quantity`}
                            className="w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-surface-container cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-semibold text-primary tabular-nums">
                          ₹{ci.unitPrice * ci.quantity}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="p-6 border-t border-outline-variant bg-surface-container-low/50 space-y-4 shrink-0">
            <div className="space-y-1.5 text-sm font-body">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Delivery</span>
                <span className="font-mono tabular-nums">
                  {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between font-title font-semibold text-base text-on-surface pt-2 border-t border-outline-variant/60">
                <span>Total</span>
                <span className="font-mono tabular-nums">₹{total}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full rounded-full bg-primary text-on-primary py-3.5 font-label text-sm font-semibold hover:bg-primary-container cursor-pointer transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full rounded-full bg-primary text-on-primary py-3.5 font-label text-sm font-semibold hover:bg-primary-container cursor-pointer transition-colors tabular-nums"
              >
                Place Order · ₹{total}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
