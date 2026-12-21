import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Leaf,
  Package,
  Plus,
  ShieldCheck,
  Sparkles,
  Sprout,
  Truck,
  Zap,
  Hand,
  Apple,
} from 'lucide-react';
import {
  CONVENIENCE_STEPS,
  CORE_VALUES,
  IMAGES,
  MENU_ITEMS,
  TESTIMONIALS,
} from '../data/menu';
import { useReveal } from '../hooks/useReveal';
import type { MenuCategoryId, MenuItem } from '../types';
import { FreshImage } from './FreshImage';

interface HomePageProps {
  onGoToMenu: (category?: MenuCategoryId) => void;
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

const VALUE_ICONS = {
  leaf: Leaf,
  shield: ShieldCheck,
  sprout: Sprout,
  clock: Clock,
  check: CheckCircle2,
} as const;

const FRUIT_CHIPS = ['Watermelon', 'Mango', 'Dragon Fruit', 'Kiwi', 'Pomegranate', 'Berries'];

const MENU_PILLS: { id: MenuCategoryId; label: string }[] = [
  { id: 'fresh-fruits', label: 'Fresh Fruits' },
  { id: 'bowls', label: 'Fruit Bowls' },
  { id: 'salads', label: 'Fruit Salads' },
  { id: 'juices', label: 'Fresh Juices' },
  { id: 'sprouts', label: 'Sprouts' },
  { id: 'platters', label: 'Healthy Platters' },
  { id: 'post-workout', label: 'Post Workout' },
  { id: 'seasonal', label: 'Seasonal Specials' },
];

const JUICE_IDS = [
  'valencia-orange',
  'ruby-pomegranate',
  'sweet-mosambi',
  'watermelon-mint',
  'golden-pineapple',
  'mixed-fruit-juice',
];

const TRUST_PILLARS = [
  { icon: Leaf, label: 'Fresh Ingredients' },
  { icon: Hand, label: 'Hygienic Prep' },
  { icon: Package, label: 'Quality Packaging' },
  { icon: Apple, label: 'Carefully Selected' },
  { icon: Clock, label: 'Freshly Prepared' },
  { icon: Truck, label: 'Reliable Service' },
];

export function HomePage({ onGoToMenu, onSelectItem, onQuickAdd }: HomePageProps) {
  const heroReveal = useReveal();
  const introImgReveal = useReveal();
  const introTextReveal = useReveal();
  const featuredHeadReveal = useReveal();
  const featuredRowReveal = useReveal();
  const categoriesHeadReveal = useReveal();
  const categoriesPillsReveal = useReveal();
  const fruitTextReveal = useReveal();
  const fruitImgReveal = useReveal();
  const juiceImgReveal = useReveal();
  const juiceTextReveal = useReveal();
  const valuesHeadReveal = useReveal();
  const valuesGridReveal = useReveal();
  const convHeadReveal = useReveal();
  const convGridReveal = useReveal();
  const plattersHeadReveal = useReveal();
  const plattersGridReveal = useReveal();
  const trustHeadReveal = useReveal();
  const trustGridReveal = useReveal();
  const testHeadReveal = useReveal();
  const testGridReveal = useReveal();
  const storyImgReveal = useReveal();
  const storyTextReveal = useReveal();
  const ctaReveal = useReveal();

  const findItem = (id: string) => MENU_ITEMS.find((item) => item.id === id);

  const featuredTop = [
    findItem('fresh-fruit-bowl'),
    findItem('cold-pressed-classic'),
    findItem('sprouts-crunch-bowl'),
  ].filter(Boolean) as MenuItem[];

  const postWorkoutItem = findItem('post-workout-platter');
  const seasonalBoxItem = findItem('seasonal-fruit-box');
  const juiceItems = JUICE_IDS.map(findItem).filter(Boolean) as MenuItem[];
  const sunriseItem = findItem('sunrise-fruit-juice');
  const deskItem = findItem('desk-refresh-box');
  const everydayItem = findItem('everyday-greens-fruit');
  const gatheringItem = findItem('the-gathering-platter');

  return (
    <main className="flex-1">
      {/* 1. Full-bleed Overlapping Hero Lookbook */}
      <section className="relative">
        <div className="h-[460px] lg:h-[600px] w-full overflow-hidden bg-surface-container">
          <FreshImage
            src={IMAGES.heroSpread}
            alt="Assorted fresh tropical fruits, ready-to-eat fruit bowls, and chilled glass juice bottles"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-3xl mx-auto px-6 -mt-24 sm:-mt-28 relative z-10 pb-16">
          <div
            ref={heroReveal.ref}
            className={`bg-surface-container-lowest rounded-3xl p-8 lg:p-12 border border-outline-variant text-center flex flex-col items-center gap-5 ${heroReveal.className}`}
          >
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
              Ready-to-eat fresh produce
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[64px] lg:leading-[68px] tracking-tight text-on-surface text-balance">
              FRESHNESS, MADE EASY.
            </h1>
            <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-xl text-pretty leading-relaxed">
              Fresh fruits, juicy juices, nourishing bowls and healthy platters — prepared fresh and
              ready when you are.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onGoToMenu('all')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors duration-200 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onGoToMenu('bowls')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low text-on-surface border border-outline-variant px-7 py-3.5 font-label text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors duration-200 hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Order Fresh</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Terracotta Band: Brand Introduction */}
      <section className="bg-primary-container text-on-primary-container py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div ref={introImgReveal.ref} className={`md:col-span-5 ${introImgReveal.className}`}>
            <div className="rounded-t-full overflow-hidden aspect-[3/4] border-4 border-surface bg-surface-container">
              <FreshImage
                src={IMAGES.lifestyleEatingBowl}
                alt="Young customer enjoying a fresh colorful fruit bowl in a bright sunlit space"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            </div>
          </div>
          <div
            ref={introTextReveal.ref}
            className={`md:col-span-7 flex flex-col gap-5 ${introTextReveal.className}`}
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl lg:leading-[54px] tracking-tight text-on-primary-container text-balance">
              HEALTHY SHOULDN&apos;T BE HARD.
            </h2>
            <p className="font-body text-lg text-on-primary-container/95 max-w-prose text-pretty leading-relaxed">
              From fresh fruits to ready-to-eat bowls, juices and nourishing platters, Thee Fruit
              Corner makes it easier to choose something good for you.
            </p>
            <p className="font-body text-base text-on-primary-container/90 max-w-prose text-pretty leading-relaxed">
              You want to eat healthy. We make it effortless — washed, hand-cut, and packed fresh
              so all you have to do is open, eat and get on with your day.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Archway Framed Featured Showcase */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div
          ref={featuredHeadReveal.ref}
          className={`text-center max-w-2xl mx-auto mb-14 ${featuredHeadReveal.className}`}
        >
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
            Daily Selection
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface mt-2">
            WHAT&apos;S FRESH TODAY?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTop.map((item) => {
            const shortCta =
              item.category === 'bowls'
                ? 'Order Bowl'
                : item.category === 'juices'
                  ? 'Order Juice'
                  : 'Order Sprouts';
            return (
              <article
                key={item.id}
                className="group flex flex-col items-center text-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className="w-full aspect-[3/4] rounded-t-full overflow-hidden border border-outline-variant bg-surface-container block cursor-pointer"
                >
                  <FreshImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </button>
                <h3 className="font-headline font-semibold text-xl sm:text-2xl text-on-surface">
                  {item.name} ·{' '}
                  <span className="font-mono text-primary tabular-nums">₹{item.price}</span>
                </h3>
                <p className="font-body text-sm text-on-surface-variant max-w-xs leading-relaxed">
                  {item.description.split(' — ')[0]}.
                </p>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="font-label text-sm font-semibold text-primary hover:text-primary-container cursor-pointer transition-colors"
                  >
                    {shortCta} →
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(item)}
                    className="inline-flex items-center gap-1 rounded-full bg-surface-container-low border border-outline-variant px-3 py-1 font-label text-xs font-semibold text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Quick Add</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div
          ref={featuredRowReveal.ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 ${featuredRowReveal.className}`}
        >
          {postWorkoutItem && (
            <button
              type="button"
              onClick={() => onSelectItem(postWorkoutItem)}
              className="group text-left bg-surface-container-low rounded-3xl p-6 flex items-center gap-6 border border-outline-variant hover:bg-surface-container transition-colors duration-200 cursor-pointer"
            >
              <FreshImage
                src={postWorkoutItem.image}
                alt={postWorkoutItem.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover shrink-0"
              />
              <div>
                <h3 className="font-headline font-semibold text-xl sm:text-2xl text-on-surface">
                  {postWorkoutItem.name} ·{' '}
                  <span className="font-mono text-primary tabular-nums">
                    ₹{postWorkoutItem.price}
                  </span>
                </h3>
                <p className="font-body text-sm text-on-surface-variant mt-1 leading-relaxed">
                  Banana, berries, sprouts &amp; chilled watermelon cubes.
                </p>
              </div>
            </button>
          )}
          {seasonalBoxItem && (
            <button
              type="button"
              onClick={() => onSelectItem(seasonalBoxItem)}
              className="group text-left bg-surface-container-low rounded-3xl p-6 flex items-center gap-6 border border-outline-variant hover:bg-surface-container transition-colors duration-200 cursor-pointer"
            >
              <FreshImage
                src={seasonalBoxItem.image}
                alt={seasonalBoxItem.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover shrink-0"
              />
              <div>
                <h3 className="font-headline font-semibold text-xl sm:text-2xl text-on-surface">
                  {seasonalBoxItem.name} ·{' '}
                  <span className="font-mono text-primary tabular-nums">
                    ₹{seasonalBoxItem.price}
                  </span>
                </h3>
                <p className="font-body text-sm text-on-surface-variant mt-1 leading-relaxed">
                  Alphonso mango, pink dragon fruit, kiwi &amp; berries.
                </p>
              </div>
            </button>
          )}
        </div>
      </section>

      {/* 4. Menu Categories (Pill Navigation) */}
      <section className="bg-surface-container-low py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div
            ref={categoriesHeadReveal.ref}
            className={`text-center max-w-2xl mx-auto mb-10 ${categoriesHeadReveal.className}`}
          >
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary-container">
              Our Menu
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface mt-2">
              PICK YOUR KIND OF FRESH.
            </h2>
          </div>

          <div
            ref={categoriesPillsReveal.ref}
            className={`flex flex-wrap justify-center gap-3 ${categoriesPillsReveal.className}`}
          >
            {MENU_PILLS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onGoToMenu(cat.id)}
                className="rounded-full bg-surface-container-lowest border border-outline-variant px-6 py-3 font-label text-sm font-semibold text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary cursor-pointer transition-colors duration-200 whitespace-nowrap"
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Fresh Fruit Showcase */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div
            ref={fruitTextReveal.ref}
            className={`lg:col-span-5 flex flex-col gap-5 ${fruitTextReveal.className}`}
          >
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
              All Fruits, One Place
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface text-balance">
              A LITTLE BIT OF EVERY FRUIT.
            </h2>
            <p className="font-body text-lg text-on-surface-variant text-pretty leading-relaxed">
              Watermelon, pineapple, papaya, Alphonso mango, strawberry, kiwi, dragon fruit,
              pomegranate, grapes, and muskmelon — selected daily at peak ripeness.
            </p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pt-2 font-label text-sm text-on-surface-variant">
              {FRUIT_CHIPS.map((fruit, idx) => (
                <span key={fruit} className="inline-flex items-center gap-2.5">
                  <span className="text-on-surface font-medium">{fruit}</span>
                  {idx < FRUIT_CHIPS.length - 1 && (
                    <span className="text-outline" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div ref={fruitImgReveal.ref} className={`lg:col-span-7 ${fruitImgReveal.className}`}>
            <div className="overflow-hidden rounded-3xl bg-surface-container aspect-[16/10] border border-outline-variant">
              <FreshImage
                src={IMAGES.fruitCollageVariety}
                alt="Editorial collage of sliced watermelon, pineapple, dragon fruit, mango, strawberries, kiwi, and pomegranate"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Fresh Juice Section */}
      <section className="bg-surface-container-low py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div ref={juiceImgReveal.ref} className={`lg:col-span-5 ${juiceImgReveal.className}`}>
            <div className="overflow-hidden rounded-t-full bg-surface-container aspect-[3/4] max-h-[540px] w-full border border-outline-variant">
              <FreshImage
                src={IMAGES.featuredColdJuice}
                alt="Transparent glass bottles of chilled fresh orange, pomegranate, and pineapple juices with condensation droplets"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            </div>
          </div>

          <div
            ref={juiceTextReveal.ref}
            className={`lg:col-span-7 flex flex-col gap-6 ${juiceTextReveal.className}`}
          >
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary-container">
              Chilled Glass Bottles
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface text-balance">
              JUICY BY NATURE.
            </h2>
            <p className="font-body text-lg text-on-surface-variant max-w-prose text-pretty leading-relaxed">
              Pure fruit pressed fresh to order and bottled in transparent glass — nothing diluted,
              nothing artificial.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 py-2">
              {juiceItems.map((juice) => (
                <button
                  key={juice.id}
                  type="button"
                  onClick={() => onSelectItem(juice)}
                  className="text-left group bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant hover:border-primary transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-2"
                >
                  <p className="font-title font-semibold text-base text-on-surface group-hover:text-primary transition-colors">
                    {juice.name}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-sm font-medium text-primary tabular-nums">
                      ₹{juice.price}
                    </p>
                    <span className="text-xs font-semibold text-on-surface-variant group-hover:text-primary transition-colors">
                      + Add
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div>
              <button
                type="button"
                onClick={() => onGoToMenu('juices')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-sm font-semibold whitespace-nowrap hover:bg-primary-container cursor-pointer transition-colors duration-200"
              >
                <span>Explore Juices</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Core Values */}
      <section id="values" className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div ref={valuesHeadReveal.ref} className={`max-w-2xl mb-14 ${valuesHeadReveal.className}`}>
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
            Our Core Values
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface mt-2">
            WHAT WE STAND FOR.
          </h2>
        </div>

        <div
          ref={valuesGridReveal.ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 ${valuesGridReveal.className}`}
        >
          {CORE_VALUES.map((val) => {
            const Icon = VALUE_ICONS[val.icon];
            return (
              <div
                key={val.number}
                className="flex flex-col gap-3 border-t border-outline-variant pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-medium text-primary tabular-nums">
                    {val.number}
                  </span>
                  <Icon className="w-5 h-5 text-on-surface-variant" aria-hidden="true" />
                </div>
                <h3 className="font-title font-semibold text-lg text-on-surface">{val.title}</h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. Convenience Section (Espresso Dark Band) */}
      <section className="bg-inverse-surface text-inverse-on-surface py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={convHeadReveal.ref} className={`max-w-3xl mb-14 ${convHeadReveal.className}`}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-inverse-on-surface text-balance">
              NO CUTTING. NO PREPPING. NO EXCUSES.
            </h2>
            <p className="font-body text-lg text-inverse-on-surface/85 mt-4 max-w-prose text-pretty leading-relaxed">
              Your healthy choice is already prepared. Just open, eat and get on with your day.
            </p>
          </div>

          <div
            ref={convGridReveal.ref}
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${convGridReveal.className}`}
          >
            {CONVENIENCE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-outline/40 p-6 flex flex-col gap-3"
              >
                <span className="font-mono text-xs font-medium text-secondary-container tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-title font-semibold text-lg text-inverse-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-inverse-on-surface/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Lifestyle-Based Platters */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div
          ref={plattersHeadReveal.ref}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 ${plattersHeadReveal.className}`}
        >
          <div>
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
              Curated Platters
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface mt-2">
              MADE FOR YOUR KIND OF DAY.
            </h2>
          </div>
        </div>

        <div
          ref={plattersGridReveal.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${plattersGridReveal.className}`}
        >
          <article className="bg-surface-container-low rounded-3xl p-6 flex flex-col justify-between gap-5 border border-outline-variant">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-secondary">
                <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                Post Workout
              </span>
              <h3 className="font-headline font-semibold text-2xl text-on-surface">
                Recovery Fuel Platter
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Fresh, nourishing combinations of banana, berries, sprouts, and hydrating melon for
                after training.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                postWorkoutItem ? onSelectItem(postWorkoutItem) : onGoToMenu('post-workout')
              }
              className="self-start font-label text-sm font-semibold text-primary-container hover:underline cursor-pointer"
            >
              Order Post Workout →
            </button>
          </article>

          <article className="bg-surface-container-low rounded-3xl p-6 flex flex-col justify-between gap-5 border border-outline-variant">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold text-citrus">Morning Boost</span>
              <h3 className="font-headline font-semibold text-2xl text-on-surface">
                Sunrise Fruit &amp; Juice
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Bright citrus, papaya, and cold-pressed orange juice to start your morning feeling
                light.
              </p>
            </div>
            <button
              type="button"
              onClick={() => (sunriseItem ? onSelectItem(sunriseItem) : onGoToMenu('platters'))}
              className="self-start font-label text-sm font-semibold text-primary-container hover:underline cursor-pointer"
            >
              Order Morning Boost →
            </button>
          </article>

          <article className="bg-surface-container-low rounded-3xl p-6 flex flex-col justify-between gap-5 border border-outline-variant">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold text-on-surface-variant">
                Office Break
              </span>
              <h3 className="font-headline font-semibold text-2xl text-on-surface">
                Desk Refresh Box
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Easy, mess-free fruit cubes and sprouts for busy workdays when you want a real
                snack.
              </p>
            </div>
            <button
              type="button"
              onClick={() => (deskItem ? onSelectItem(deskItem) : onGoToMenu('platters'))}
              className="self-start font-label text-sm font-semibold text-primary-container hover:underline cursor-pointer"
            >
              Order Office Break →
            </button>
          </article>

          <article className="bg-surface-container-low rounded-3xl p-6 flex flex-col justify-between gap-5 border border-outline-variant">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-secondary">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Light &amp; Fresh
              </span>
              <h3 className="font-headline font-semibold text-2xl text-on-surface">
                Everyday Greens &amp; Fruit
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Simple, hydrating melon, apple, and pomegranate bowls for a clean midday meal.
              </p>
            </div>
            <button
              type="button"
              onClick={() => (everydayItem ? onSelectItem(everydayItem) : onGoToMenu('platters'))}
              className="self-start font-label text-sm font-semibold text-primary-container hover:underline cursor-pointer"
            >
              Order Light &amp; Fresh →
            </button>
          </article>

          <article className="sm:col-span-2 bg-surface-container-lowest rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-outline-variant">
            <div className="flex flex-col gap-2 max-w-md">
              <span className="font-label text-xs font-semibold text-tertiary">
                Sharing Platter
              </span>
              <h3 className="font-headline font-semibold text-2xl text-on-surface mt-1">
                The Gathering Platter
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                A generous curated selection of seasonal fruits, berries, and chilled juices built
                for friends, teams, and family tables.
              </p>
              <button
                type="button"
                onClick={() =>
                  gatheringItem ? onSelectItem(gatheringItem) : onGoToMenu('platters')
                }
                className="self-start font-label text-sm font-semibold text-primary hover:underline mt-2 cursor-pointer"
              >
                Order Sharing Platter →
              </button>
            </div>
            <button
              type="button"
              onClick={() => (gatheringItem ? onSelectItem(gatheringItem) : onGoToMenu('platters'))}
              className="w-full md:w-64 aspect-[4/3] overflow-hidden rounded-2xl bg-surface-container shrink-0 cursor-pointer"
            >
              <FreshImage
                src={IMAGES.finalCtaPlatter}
                alt="Sharing platter of assorted fresh fruits"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </button>
          </article>
        </div>
      </section>

      {/* 10. Trust Section */}
      <section className="bg-surface-container-low py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div
            ref={trustHeadReveal.ref}
            className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 ${trustHeadReveal.className}`}
          >
            <h2 className="font-headline font-semibold text-3xl sm:text-4xl text-on-surface">
              FRESH YOU CAN TRUST.
            </h2>
            <p className="font-body text-base text-on-surface-variant max-w-md">
              Consistent quality and careful preparation in every single box.
            </p>
          </div>
          <div
            ref={trustGridReveal.ref}
            className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 ${trustGridReveal.className}`}
          >
            {TRUST_PILLARS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant"
              >
                <Icon className="w-5 h-5 text-primary mb-2.5" aria-hidden="true" />
                <p className="font-title font-semibold text-sm sm:text-base text-on-surface">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div ref={testHeadReveal.ref} className={`mb-10 ${testHeadReveal.className}`}>
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
            Community
          </span>
          <h2 className="font-headline font-semibold text-3xl sm:text-4xl text-on-surface mt-2">
            LOVED BY EVERYDAY REGULARS.
          </h2>
        </div>

        <div
          ref={testGridReveal.ref}
          className={`flex md:grid md:grid-cols-3 gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory ${testGridReveal.className}`}
        >
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.name}
              className="min-w-[280px] snap-start bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant flex flex-col justify-between gap-6"
            >
              <p className="font-body text-base text-on-surface text-pretty leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="flex items-center justify-between gap-3">
                <span className="font-title font-semibold text-base text-on-surface">{t.name}</span>
                <span className="font-label text-xs font-medium text-on-surface-variant">
                  {t.role}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 12. Brand Story */}
      <section id="about" className="bg-surface-container-low py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div ref={storyImgReveal.ref} className={`lg:col-span-6 ${storyImgReveal.className}`}>
            <div className="overflow-hidden rounded-3xl bg-surface-container aspect-[16/10] border border-outline-variant">
              <FreshImage
                src={IMAGES.brandStoryPrep}
                alt="Spotless modern prep counter with fresh whole fruits and neatly packed transparent bowls"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div
            ref={storyTextReveal.ref}
            className={`lg:col-span-6 flex flex-col gap-5 ${storyTextReveal.className}`}
          >
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary-container">
              Our Story
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface text-balance">
              MORE THAN JUST FRUIT.
            </h2>
            <p className="font-body text-lg text-on-surface-variant text-pretty leading-relaxed">
              Thee Fruit Corner exists to make fresh, healthy food easier to incorporate into
              everyday life — without the shopping, peeling, chopping, or cleanup.
            </p>
            <p className="font-body text-base text-on-surface-variant text-pretty leading-relaxed">
              We combine the care of a modern café with the honesty of fresh produce so choosing
              something nourishing becomes the easiest part of your routine.
            </p>
          </div>
        </div>
      </section>

      {/* 13. Final CTA (Olive Sage Band) */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div
          ref={ctaReveal.ref}
          className={`bg-secondary text-on-secondary rounded-3xl p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${ctaReveal.className}`}
        >
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-secondary text-balance">
              READY TO EAT BETTER?
            </h2>
            <p className="font-body text-lg text-on-secondary/90 text-pretty">
              Fresh fruits, juices, bowls and platters — made ready for you.
            </p>
            <div className="flex flex-wrap gap-4 pt-3">
              <button
                type="button"
                onClick={() => onGoToMenu('all')}
                className="inline-flex items-center justify-center rounded-full bg-surface text-on-surface px-7 py-3.5 font-label text-sm font-semibold whitespace-nowrap hover:bg-surface-container-low cursor-pointer transition-colors duration-200"
              >
                ORDER NOW
              </button>
              <button
                type="button"
                onClick={() => onGoToMenu('all')}
                className="inline-flex items-center justify-center rounded-full border border-surface text-on-secondary px-7 py-3.5 font-label text-sm font-semibold whitespace-nowrap hover:bg-on-secondary/10 cursor-pointer transition-colors duration-200"
              >
                VIEW MENU
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <FreshImage
              src={IMAGES.fruitCollageVariety}
              alt="Fruit variety"
              className="rounded-2xl aspect-square object-cover w-full"
            />
            <FreshImage
              src={IMAGES.finalCtaPlatter}
              alt="Sharing platter"
              className="rounded-2xl aspect-square object-cover w-full"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
