import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Layers3,
  LockKeyhole,
  Mail,
  MoveUpRight,
  Play,
  Sparkles,
} from 'lucide-react'
import { type FormEvent, useState } from 'react'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

const features = [
  {
    icon: Layers3,
    label: 'Signal Layer',
    title: 'One workspace for the work behind every launch.',
    body: 'Bind briefs, customer research, roadmaps, and status updates into a shared operating layer that stays readable at speed.',
    stat: '18 teams',
  },
  {
    icon: BarChart3,
    label: 'Decision Trail',
    title: 'Keep context attached to the call that mattered.',
    body: 'Capture what changed, who weighed in, and which tradeoffs survived review so teams stop rebuilding old debates.',
    stat: '41.6% less rework',
  },
  {
    icon: LockKeyhole,
    label: 'Private by Design',
    title: 'Boardroom-grade controls without slowing people down.',
    body: 'Role-aware spaces, audit-ready history, and field-level permissions keep confidential launches contained.',
    stat: 'SOC 2 ready',
  },
]

const testimonials = [
  {
    quote:
      'Northline gave our product, sales, and success leads the same version of the truth. The best part is how quiet it feels.',
    name: 'Mira Voss',
    role: 'VP Product, Kestrel Labs',
  },
  {
    quote:
      'We replaced a maze of update docs with one operating room. Executive review went from theatre to decisions.',
    name: 'Theo Marchand',
    role: 'COO, Harbor & Finch',
  },
  {
    quote:
      'The design is disciplined enough for leadership and fast enough for teams that are still changing the plan twice a day.',
    name: 'Anika Rao',
    role: 'Director of Growth, Slatewell',
  },
]

function LandingPage() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  async function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormState('submitting')

    try {
      const formData = new FormData(event.currentTarget)
      const encodedForm = new URLSearchParams()

      formData.forEach((value, key) => {
        if (typeof value === 'string') {
          encodedForm.append(key, value)
        }
      })

      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodedForm.toString(),
      })

      if (!response.ok) {
        throw new Error('Newsletter signup failed')
      }

      event.currentTarget.reset()
      setFormState('success')
    } catch {
      setFormState('error')
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f3f0e8] text-[#1d221f]">
      <section className="relative min-h-[92vh] border-b border-[#1d221f]/15 px-5 py-6 sm:px-8 lg:px-12">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(29,34,31,.08)_1px,transparent_1px),linear-gradient(180deg,rgba(29,34,31,.08)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative mx-auto flex max-w-7xl flex-col">
          <nav className="flex items-center justify-between border-b border-[#1d221f]/15 pb-5">
            <a className="group flex items-center gap-3" href="#top" aria-label="Northline home">
              <span className="grid size-10 place-items-center rounded-full bg-[#1d221f] text-sm font-black text-[#f3f0e8]">
                N
              </span>
              <span className="font-serif text-2xl tracking-normal">Northline</span>
            </a>
            <div className="hidden items-center gap-7 text-sm font-semibold text-[#1d221f]/70 md:flex">
              <a className="transition hover:text-[#1d221f]" href="#features">
                Features
              </a>
              <a className="transition hover:text-[#1d221f]" href="#proof">
                Proof
              </a>
              <a className="transition hover:text-[#1d221f]" href="#newsletter">
                Newsletter
              </a>
            </div>
            <a
              className="inline-flex items-center gap-2 rounded-full bg-[#ba4a32] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(186,74,50,.25)] transition hover:-translate-y-0.5 hover:bg-[#a63e29] focus:outline-none focus:ring-4 focus:ring-[#ba4a32]/25"
              href="#cta"
            >
              Request demo
              <ArrowRight size={16} strokeWidth={2.5} />
            </a>
          </nav>

          <div id="top" className="grid gap-10 pb-14 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:items-end lg:pt-24">
            <div className="max-w-4xl">
              <div className="mb-8 inline-flex items-center gap-3 border border-[#1d221f]/20 bg-[#f8f5ed]/80 px-4 py-2 text-sm font-bold uppercase tracking-[.16em] text-[#637568]">
                <Sparkles size={16} />
                Launch operations for exacting teams
              </div>
              <h1 className="max-w-5xl font-serif text-[clamp(3.4rem,8vw,8.75rem)] leading-[.84] tracking-normal">
                The calm control room for product launches.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-[#455148] sm:text-xl">
                Northline turns scattered plans, decisions, and executive updates into a crisp launch workspace your whole company can trust.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d221f] px-7 py-4 font-bold text-[#f8f5ed] transition hover:-translate-y-0.5 hover:bg-[#2c332f] focus:outline-none focus:ring-4 focus:ring-[#1d221f]/20"
                  href="#cta"
                >
                  Book a working session
                  <MoveUpRight size={18} />
                </a>
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1d221f]/25 bg-[#f8f5ed]/70 px-7 py-4 font-bold text-[#1d221f] transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-4 focus:ring-[#1d221f]/10"
                  href="#features"
                >
                  <Play size={17} fill="currentColor" />
                  See the workflow
                </a>
              </div>
            </div>

            <div className="relative lg:pb-4">
              <div className="absolute -left-8 top-10 hidden h-40 w-40 rounded-full border border-[#1d221f]/20 lg:block" />
              <div className="relative border border-[#1d221f]/20 bg-[#f8f5ed] p-4 shadow-[18px_18px_0_rgba(29,34,31,.09)]">
                <div className="grid grid-cols-[1.1fr_.9fr] gap-3">
                  <div className="min-h-72 bg-[#314338] p-5 text-[#f8f5ed]">
                    <p className="text-xs font-bold uppercase tracking-[.18em] text-[#c7d8c9]">Launch pulse</p>
                    <div className="mt-14 font-serif text-6xl">73%</div>
                    <p className="mt-3 max-w-48 text-sm leading-6 text-[#d7e2d8]">Readiness rose after pricing, legal, and enablement decisions were locked.</p>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-[#d9c799] p-4">
                      <p className="text-xs font-bold uppercase tracking-[.16em]">Blocked</p>
                      <p className="mt-8 text-3xl font-black">4</p>
                    </div>
                    <div className="bg-[#ba4a32] p-4 text-white">
                      <p className="text-xs font-bold uppercase tracking-[.16em]">Decisions</p>
                      <p className="mt-8 text-3xl font-black">27</p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {['Pricing memo', 'Field enablement', 'Launch review'].map((item) => (
                    <div key={item} className="border border-[#1d221f]/15 bg-white/70 p-4">
                      <CheckCircle2 className="mb-8 text-[#637568]" size={20} />
                      <p className="text-sm font-bold">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#ba4a32]">Feature Highlights</p>
              <h2 className="mt-4 max-w-xl font-serif text-5xl leading-[.95] sm:text-6xl">
                Built for decisions, not decorative dashboards.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <article
                    key={feature.title}
                    className={`border border-[#1d221f]/15 bg-[#f8f5ed] p-6 shadow-[10px_10px_0_rgba(29,34,31,.06)] ${
                      index === 0 ? 'md:col-span-2 md:grid md:grid-cols-[.85fr_1.15fr] md:gap-8' : ''
                    }`}
                  >
                    <div>
                      <div className="mb-8 flex items-center justify-between gap-4">
                        <span className="grid size-12 place-items-center rounded-full bg-[#314338] text-[#f8f5ed]">
                          <Icon size={22} />
                        </span>
                        <span className="text-sm font-black uppercase tracking-[.14em] text-[#637568]">{feature.stat}</span>
                      </div>
                      <p className="text-sm font-black uppercase tracking-[.16em] text-[#ba4a32]">{feature.label}</p>
                    </div>
                    <div>
                      <h3 className="mt-3 text-2xl font-black leading-tight">{feature.title}</h3>
                      <p className="mt-4 leading-7 text-[#455148]">{feature.body}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="proof" className="bg-[#1d221f] px-5 py-20 text-[#f8f5ed] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[.18em] text-[#d9c799]">Testimonials</p>
            <h2 className="mt-4 font-serif text-5xl leading-none sm:text-6xl">Trusted by operators who dislike noise.</h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_.9fr_1.05fr]">
            {testimonials.map((testimonial, index) => (
              <figure
                key={testimonial.name}
                className={`border border-[#f8f5ed]/15 bg-[#29302c] p-7 ${
                  index === 1 ? 'lg:mt-12' : ''
                }`}
              >
                <blockquote className="font-serif text-2xl leading-tight">"{testimonial.quote}"</blockquote>
                <figcaption className="mt-10 border-t border-[#f8f5ed]/15 pt-5">
                  <p className="font-black">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-[#d0d8d1]/75">{testimonial.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 border-y border-[#1d221f]/15 py-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[.18em] text-[#637568]">Call to Action</p>
            <h2 className="mt-4 max-w-3xl font-serif text-5xl leading-none sm:text-7xl">
              Run your next launch from one decisive place.
            </h2>
          </div>
          <a
            className="inline-flex w-fit items-center justify-center gap-3 rounded-full bg-[#ba4a32] px-8 py-5 font-black text-white shadow-[0_16px_40px_rgba(186,74,50,.25)] transition hover:-translate-y-0.5 hover:bg-[#a63e29] focus:outline-none focus:ring-4 focus:ring-[#ba4a32]/25"
            href="mailto:hello@northline.example"
          >
            Start with Northline
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <footer id="newsletter" className="bg-[#e5decb] px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-[#1d221f] text-sm font-black text-[#f3f0e8]">N</span>
              <span className="font-serif text-2xl">Northline</span>
            </div>
            <p className="mt-5 max-w-md leading-7 text-[#455148]">
              Monthly notes on launch discipline, operating reviews, and the small decisions that protect momentum.
            </p>
          </div>

          <form
            name="newsletter"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleNewsletterSubmit}
            className="border border-[#1d221f]/15 bg-[#f8f5ed] p-4 sm:p-5"
          >
            <input type="hidden" name="form-name" value="newsletter" />
            <p className="hidden">
              <label>
                Do not fill this out: <input name="bot-field" />
              </label>
            </p>
            <label className="text-sm font-black uppercase tracking-[.16em] text-[#637568]" htmlFor="newsletter-email">
              Newsletter signup
            </label>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#637568]" size={18} />
                <input
                  id="newsletter-email"
                  className="h-14 w-full min-w-0 border border-[#1d221f]/15 bg-white pl-12 pr-4 text-base outline-none transition placeholder:text-[#6c746d]/65 focus:border-[#ba4a32] focus:ring-4 focus:ring-[#ba4a32]/15"
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
              <button
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#1d221f] px-6 font-black text-[#f8f5ed] transition hover:-translate-y-0.5 hover:bg-[#314338] focus:outline-none focus:ring-4 focus:ring-[#1d221f]/15 disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={formState === 'submitting'}
              >
                {formState === 'submitting' ? 'Joining' : 'Join list'}
                <ArrowRight size={17} />
              </button>
            </div>
            {formState === 'success' && (
              <p className="mt-3 text-sm font-bold text-[#314338]">You're on the list.</p>
            )}
            {formState === 'error' && (
              <p className="mt-3 text-sm font-bold text-[#a63e29]">Signup did not go through. Try again.</p>
            )}
          </form>
        </div>
      </footer>
    </main>
  )
}
