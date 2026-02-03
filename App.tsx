import React, { useMemo, useState } from 'react';
import { Check, Play } from 'lucide-react';

type RoutePath = '/funnel/step1' | '/thank-you';

type BookingFormState = {
  fullName: string;
  email: string;
  whatsapp: string;
  preferredDate: string;
  preferredTime: string;
  timeline: 'Now' | 'Later' | 'Never' | '';
  investmentReady: 'Yes' | 'No' | '';
  seenElyscents: 'Yes' | 'No' | '';
  categories: string[];
};

const defaultFormState: BookingFormState = {
  fullName: '',
  email: '',
  whatsapp: '',
  preferredDate: '',
  preferredTime: '',
  timeline: '',
  investmentReady: '',
  seenElyscents: '',
  categories: [],
};

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() => {
    if (typeof window === 'undefined') {
      return '/funnel/step1';
    }
    return window.location.pathname === '/thank-you' ? '/thank-you' : '/funnel/step1';
  });
  const [formState, setFormState] = useState<BookingFormState>(defaultFormState);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const navigate = (path: RoutePath) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    setFormErrors([]);
  };

  React.useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname === '/thank-you' ? '/thank-you' : '/funnel/step1');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleCategoryToggle = (value: string) => {
    setFormState(prev => {
      const exists = prev.categories.includes(value);
      return {
        ...prev,
        categories: exists ? prev.categories.filter(item => item !== value) : [...prev.categories, value],
      };
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: string[] = [];
    if (!formState.fullName.trim()) errors.push('Full Name is required.');
    if (!formState.email.trim()) errors.push('Email Address is required.');
    if (!formState.whatsapp.trim()) errors.push('WhatsApp Number is required.');
    if (!formState.preferredDate) errors.push('Please select a preferred date.');
    if (!formState.preferredTime) errors.push('Please select a preferred time.');
    if (!formState.timeline) errors.push('Please select when you want to launch.');
    if (!formState.investmentReady) errors.push('Please confirm investment readiness.');
    if (!formState.seenElyscents) errors.push('Please confirm if you have seen Elyscents.');

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    const payload = {
      full_name: formState.fullName,
      email: formState.email,
      whatsapp: formState.whatsapp,
      preferred_date: formState.preferredDate,
      preferred_time: formState.preferredTime,
      timeline: formState.timeline,
      investment_ready: formState.investmentReady,
      seen_elyscents: formState.seenElyscents,
      categories: formState.categories,
      submitted_at: new Date().toISOString(),
      source: 'Creative Bilal Funnel',
    };

    console.info('Supabase-ready payload', payload);
    setToast('Booking confirmed! We will reach out to you shortly.');
    setFormErrors([]);
    setFormState(defaultFormState);
    window.setTimeout(() => setToast(null), 4000);
  };

  const pricingFeatures = useMemo(
    () => [
      'Custom Brand Name & Logo',
      'Premium Packaging & Label Design',
      'Product Bottles with Printing',
      'Shopify Store (Fully Built)',
      'Product Photography + 1 Launch Ad Video',
      'Social Media Account Setup',
      'Facebook Ad Manager + Pixel Integration',
      'COD Courier + Payment Setup',
      '1-on-1 Guidance Till Launch',
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#14062a] via-[#2b0f59] to-[#10041f] text-white">
      {toast && (
        <div className="fixed top-6 right-6 z-50 rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-[#2c0f5c] shadow-[0_20px_40px_rgba(0,0,0,0.35)] animate-rise">
          {toast}
        </div>
      )}
      {currentPath === '/funnel/step1' && (
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-24 pt-12 lg:px-8">
          <header className="flex flex-col items-center gap-6 text-center">
            <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 backdrop-blur">
              Creative Bilal · Done-For-You Brand Launch
            </span>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
                Become a Brand Owner in 40 Days
              </h1>
              <h2 className="text-3xl font-semibold text-[#f6b640] md:text-5xl">Even Without a Product</h2>
              <p className="mx-auto max-w-3xl text-lg text-white/80 md:text-xl">
                We help beginners launch their own perfume, beard oil, skincare, or health brands — with packaging, store, design, and ads — all done-for-you.
              </p>
            </div>
            <div className="w-full max-w-4xl overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 backdrop-blur-2xl shadow-[0_35px_90px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-video">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/nTqJnVJilK4"
                  title="Creative Bilal Brand Launch"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-black/40 via-transparent to-black/50">
                  <button
                    type="button"
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-[#2c0f5c] shadow-2xl transition hover:scale-105"
                    aria-label="Play video"
                  >
                    <Play className="h-8 w-8" />
                  </button>
                </div>
              </div>
            </div>
          </header>

          <section className="animate-rise rounded-[2.5rem] border border-white/10 bg-white/10 p-10 shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
            <div className="mb-8">
              <h3 className="text-2xl font-semibold">🟣 What We’ll Do For You — In Just 40 Days</h3>
              <p className="mt-3 text-white/80">
                We don’t just design logos or sell courses. We build your entire brand from scratch, ready to sell.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {pricingFeatures.map(item => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur"
                >
                  <span className="mt-1 text-lg text-emerald-300">✓</span>
                  <span className="text-sm text-white/90 md:text-base">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-6">
              <h3 className="text-3xl font-semibold">Our Success Story: Elyscents</h3>
              <p className="text-white/80">
                Using the same system, Elyscents grew into one of Pakistan’s leading online perfume brands.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Daily Orders', value: '500+' },
                  { label: 'Monthly Revenue', value: '5 Crore+' },
                  { label: 'Happy Customers', value: '150k+' },
                  { label: 'Years to Scale', value: '2 Years' },
                ].map(stat => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_40px_rgba(0,0,0,0.25)] backdrop-blur"
                  >
                    <p className="text-3xl font-semibold text-[#f6b640]">{stat.value}</p>
                    <p className="text-sm text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="italic text-white/80">
                  “Testimonial placeholder — share how Elyscents scaled with a proven funnel, premium packaging, and ads.”
                </p>
                <p className="mt-4 text-sm text-white/70">From Startup to Market Leader</p>
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#35146a] via-[#2a0f4f] to-[#1a082c] p-8 shadow-[0_30px_70px_rgba(0,0,0,0.35)] backdrop-blur">
              <div className="mb-6">
                <span className="text-sm uppercase tracking-[0.3em] text-white/60">Featured Brand</span>
                <h4 className="mt-2 text-2xl font-semibold">Elyscents Visual Placeholder</h4>
              </div>
              <div className="flex-1 rounded-2xl border border-dashed border-white/30 bg-white/5" />
              <p className="mt-6 text-sm text-white/70">Image placeholder</p>
            </div>
          </section>

          <section className="space-y-8">
            <h3 className="text-3xl font-semibold">💼 Choose Your Brand Launch Package</h3>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[2.5rem] border border-white/15 bg-white/5 p-8 shadow-[0_25px_60px_rgba(0,0,0,0.3)] backdrop-blur">
                <h4 className="text-xl font-semibold">Starter Package</h4>
                <p className="mt-4 text-3xl font-semibold text-[#f6b640]">Rs. 250,000</p>
                <p className="text-sm text-white/70">Service Charges</p>
                <p className="mt-4 text-lg font-medium text-white">Product Cost: Rs. 100,000</p>
                <p className="text-sm text-white/70">100 perfumes @ Rs. 1,000</p>
                <p className="mt-6 text-white/80">“Perfect for testing the market with lower investment”</p>
              </div>
              <div className="rounded-[2.5rem] border border-[#f6b640]/40 bg-gradient-to-br from-[#3a145f] to-[#1c0a2f] p-8 shadow-[0_30px_70px_rgba(0,0,0,0.35)] backdrop-blur">
                <h4 className="text-xl font-semibold">Growth Package</h4>
                <p className="mt-4 text-3xl font-semibold text-[#f6b640]">Rs. 0</p>
                <p className="text-sm text-white/70">Service Charges</p>
                <p className="mt-4 text-lg font-medium text-white">MOQ: 1,000 units</p>
                <p className="mt-6 text-white/80">“Best value for serious entrepreneurs”</p>
              </div>
            </div>
          </section>

          <section className="rounded-[2.5rem] border border-white/10 bg-white/5 p-10 text-center shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur">
            <h3 className="text-3xl font-semibold">🚀 Get Started — Book Your Free Strategy Call</h3>
            <p className="mt-3 text-white/80">Launching 20–30 brands every month</p>
            <button
              onClick={() => navigate('/thank-you')}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#f6b640] via-[#ffd37a] to-[#f6b640] px-8 py-4 text-base font-semibold text-[#2c0f5c] shadow-[0_20px_40px_rgba(246,182,64,0.35)] transition hover:scale-[1.03]"
            >
              🎯 Get My Free Strategy Call
            </button>
            <p className="mt-4 text-sm text-white/70">✅ No spam. Your data is 100% secure.</p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl font-semibold">Transparent Pricing — No Hidden Charges</h3>
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur">
              <div className="grid grid-cols-3 border-b border-white/10 bg-white/5 px-6 py-4 text-sm uppercase tracking-[0.2em] text-white/60">
                <span>Features</span>
                <span className="text-center">Starter</span>
                <span className="text-center">Growth</span>
              </div>
              {pricingFeatures.map(feature => (
                <div key={feature} className="grid grid-cols-3 border-b border-white/5 px-6 py-4 text-sm md:text-base">
                  <span className="text-white/80">{feature}</span>
                  <span className="flex items-center justify-center">
                    <Check className="h-5 w-5 text-emerald-300" />
                  </span>
                  <span className="flex items-center justify-center">
                    <Check className="h-5 w-5 text-emerald-300" />
                  </span>
                </div>
              ))}
            </div>
          </section>

          <footer className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#2d0f5b] to-[#150626] p-10 text-center text-white/80 shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur">
            <p className="text-lg font-semibold text-white">
              You’re not just launching a product — you’re stepping into a new identity: Brand Owner.
            </p>
            <p className="mt-3">Your vision + our team = fully launched business in 40–60 days.</p>
            <p className="mt-4 text-sm text-[#f6b640]">Limited to 20 clients per month.</p>
          </footer>
        </main>
      )}

      {currentPath === '/thank-you' && (
        <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 pb-20 pt-16">
          <header className="text-center">
            <h1 className="text-4xl font-semibold md:text-5xl">Book Your 1-on-1 Brand Strategy Call</h1>
            <p className="mt-4 text-lg text-white/80">
              Get personalized guidance and discover how to launch your ecommerce brand in 30–60 days.
            </p>
          </header>

          <section className="rounded-[2.5rem] border border-white/10 bg-white/10 p-8 shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium">
                  Full Name *
                  <input
                    required
                    value={formState.fullName}
                    onChange={event => setFormState(prev => ({ ...prev, fullName: event.target.value }))}
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40"
                    placeholder="Your full name"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Email Address *
                  <input
                    required
                    type="email"
                    value={formState.email}
                    onChange={event => setFormState(prev => ({ ...prev, email: event.target.value }))}
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40"
                    placeholder="you@email.com"
                  />
                </label>
              </div>
              <label className="space-y-2 text-sm font-medium">
                WhatsApp Number *
                <input
                  required
                  value={formState.whatsapp}
                  onChange={event => setFormState(prev => ({ ...prev, whatsapp: event.target.value }))}
                  className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40"
                  placeholder="+92 3xx xxx xxxx"
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium">
                  Preferred Date *
                  <input
                    required
                    type="date"
                    value={formState.preferredDate}
                    onChange={event => setFormState(prev => ({ ...prev, preferredDate: event.target.value }))}
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Preferred Time *
                  <input
                    required
                    type="time"
                    value={formState.preferredTime}
                    onChange={event => setFormState(prev => ({ ...prev, preferredTime: event.target.value }))}
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40"
                  />
                </label>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-semibold text-white/80">How soon are you willing to open your ecommerce business?</p>
                <div className="grid gap-3 md:grid-cols-3">
                  {['Now', 'Later', 'Never'].map(option => (
                    <label
                      key={option}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
                        formState.timeline === option
                          ? 'border-[#f6b640] bg-[#f6b640]/10'
                          : 'border-white/20 bg-white/5'
                      }`}
                    >
                      {option}
                      <input
                        type="radio"
                        name="timeline"
                        value={option}
                        checked={formState.timeline === option}
                        onChange={() => setFormState(prev => ({ ...prev, timeline: option as BookingFormState['timeline'] }))}
                        className="accent-[#f6b640]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-semibold text-white/80">Do you have investment ready?</p>
                <div className="grid gap-3 md:grid-cols-2">
                  {['Yes', 'No'].map(option => (
                    <label
                      key={option}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
                        formState.investmentReady === option
                          ? 'border-[#f6b640] bg-[#f6b640]/10'
                          : 'border-white/20 bg-white/5'
                      }`}
                    >
                      {option}
                      <input
                        type="radio"
                        name="investment"
                        value={option}
                        checked={formState.investmentReady === option}
                        onChange={() =>
                          setFormState(prev => ({ ...prev, investmentReady: option as BookingFormState['investmentReady'] }))
                        }
                        className="accent-[#f6b640]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-semibold text-white/80">Have you seen Elyscents perfume brand?</p>
                <div className="grid gap-3 md:grid-cols-2">
                  {['Yes', 'No'].map(option => (
                    <label
                      key={option}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
                        formState.seenElyscents === option
                          ? 'border-[#f6b640] bg-[#f6b640]/10'
                          : 'border-white/20 bg-white/5'
                      }`}
                    >
                      {option}
                      <input
                        type="radio"
                        name="elyscents"
                        value={option}
                        checked={formState.seenElyscents === option}
                        onChange={() =>
                          setFormState(prev => ({ ...prev, seenElyscents: option as BookingFormState['seenElyscents'] }))
                        }
                        className="accent-[#f6b640]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-white/80">Interested category</p>
                <div className="grid gap-3 md:grid-cols-3">
                  {['Perfume', 'Beard Oil', 'Pain Relief Oils'].map(option => (
                    <label
                      key={option}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
                        formState.categories.includes(option)
                          ? 'border-[#f6b640] bg-[#f6b640]/10'
                          : 'border-white/20 bg-white/5'
                      }`}
                    >
                      {option}
                      <input
                        type="checkbox"
                        checked={formState.categories.includes(option)}
                        onChange={() => handleCategoryToggle(option)}
                        className="accent-[#f6b640]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {formErrors.length > 0 && (
                <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                  <p className="font-semibold">Please fix the following:</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {formErrors.map(error => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-[#4b1c85] via-[#6b27b8] to-[#4b1c85] px-6 py-4 text-base font-semibold text-white shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition hover:scale-[1.01]"
              >
                Confirm Booking &amp; Lock My Slot
              </button>
            </form>
          </section>

          <div className="text-center text-sm text-white/70">
            <button onClick={() => navigate('/funnel/step1')} className="text-[#f6b640] underline">
              ← Back to landing page
            </button>
          </div>
        </main>
      )}
    </div>
  );
};

export default App;
