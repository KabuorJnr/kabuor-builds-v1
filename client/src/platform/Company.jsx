// Kabuor Technologies, the company (/). A visitor is deciding two things: "which of these is for me?" and "can I
// trust these people?". The page answers in that order, in a plain corporate layout (one font, flat colour, a
// white header with text links and one blue action, product tiles on a regular grid, a grey footer of link
// columns): the two flagships, Kabuor ERP and Kabuor Dine, then Kabuor Shops and Kabuor Calibre, a guide to choosing, what they're
// built on, real work, a demo request, the founder and why each product exists, who we are, and a person to talk to. Styles are scoped under .ms (platform.css).
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, BarChart3, ChevronRight, Languages, ReceiptText, Smartphone, Users, Wallet } from 'lucide-react';
import { ksh } from './shared';
import DemoRequest from './DemoRequest';
import { SHOWCASES as COMPANY_SHOWCASES } from './showcases';
import { CALIBRE_URL, DINE_URL, Go, whatsapp } from './Site';
import { BrowserShot, CorporatePage, FOUNDER, PhoneShot, SectionHead } from './Corporate';
import WhatsAppIcon from './WhatsAppIcon';


const SHARED = [
  { icon: Wallet, title: 'M-Pesa first', text: 'Prompts, Paybills and Tills built in, and payments matched to invoices by themselves.' },
  { icon: ReceiptText, title: 'KRA-ready', text: 'VAT worked out as you go, and invoices prepared for eTIMS.' },
  { icon: Languages, title: 'English and Kiswahili', text: 'Plain words your whole team understands, in either language.' },
  { icon: Smartphone, title: 'Phone-first', text: 'Fast on the phones your customers and staff already use.' },
  { icon: BarChart3, title: 'Priced in shillings', text: 'One clear price per business, not per seat and not in dollars.' },
  { icon: Users, title: 'Real people', text: 'Call or WhatsApp us. We set it up with you, in person if you like.' },
];

const CHOOSE = [
  { need: 'I invoice other businesses, buy stock, and need my books and KRA in order.', product: 'Kabuor ERP', to: '/erp', text: 'Sales, M-Pesa, stock, payroll and books in one place.' },
  { need: 'I run a restaurant, café or hotel and want guests to order and pay from the table.', product: 'Kabuor Dine', to: '/dine', text: 'A QR menu on every table, kitchen screens and M-Pesa at the table.' },
  { need: 'I run a restaurant and want payroll, purchasing and full accounts too.', product: 'Start with Kabuor Dine', to: '/dine', text: 'It runs on Kabuor ERP, so moving up to the full system keeps all your data.' },
  { need: 'I want customers to find my products and order online.', product: 'Kabuor Shops', to: '/shops', text: 'Your own online shop with M-Pesa checkout, live the same day.' },
  { need: 'I look after equipment and need to know what’s been serviced and what’s due.', product: 'Kabuor Calibre', href: CALIBRE_URL, text: 'A QR label on every machine that opens its whole service record.' },
];

/** One product: picture on top, then status and price, name, what it does, and the two ways in. `flagship` tags it,
 * `row` lays it out sideways and smaller, for a product that isn't a flagship. */
function ProductTile({ picture, status, name, text, points, primary, more, flagship = false, row = false }) {
  return (
    <article className={row ? 'grid overflow-hidden rounded-lg border border-[var(--ms-line)] bg-white md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]' : 'flex flex-col overflow-hidden rounded-lg border border-[var(--ms-line)] bg-white'}>
      <div className={row ? 'relative aspect-[16/9] overflow-hidden bg-[#EEF2FC] md:aspect-auto md:min-h-[17rem]' : 'relative aspect-[16/9] overflow-hidden bg-[#EEF2FC]'}>{picture}</div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        {flagship && <span className="mb-3 w-fit rounded bg-[var(--ms-blue)] px-2.5 py-0.5 text-xs font-semibold text-white">Flagship</span>}
        <p className="text-sm text-[var(--ms-muted)]">{status}</p>
        <h3 className="mt-1 text-2xl font-semibold sm:text-[1.75rem]">{name}</h3>
        <p className="mt-2 text-base leading-relaxed text-[var(--ms-muted)]">{text}</p>
        <ul className="mt-4 space-y-1.5 text-[0.9375rem]">
          {points.map((p) => (
            <li key={p} className="flex gap-2">
              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ms-blue)]" /> {p}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
          {primary}
          {more}
        </div>
      </div>
    </article>
  );
}

export default function Company({ info }) {
  const [activeShowcaseId, setActiveShowcaseId] = useState(COMPANY_SHOWCASES[0]?.id || 'groceries');
  const activeShowcase = COMPANY_SHOWCASES.find((s) => s.id === activeShowcaseId) || COMPANY_SHOWCASES[0];

  useEffect(() => {
    document.title = 'Kabuor Technologies · Software for Kenyan businesses'; // not the platform's name (Kabuor Builds)
  }, [info]);
  const price = info?.prices?.monthly ? `From ${ksh(info.prices.monthly)} a month` : null;

  return (
    <CorporatePage cta={{ href: '#demo', label: 'Request a demo' }}>
        {/* Hero: who we are in one line, and the two things a visitor can do next. */}
        <section className="border-b border-[var(--ms-line)] bg-[#F5F7FC]">
          <div className="container-x grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:py-20">
            <div>
              <p className="text-sm font-semibold text-[var(--ms-blue)]">Kabuor Technologies</p>
              <h1 className="mt-3 text-[2.25rem] font-semibold leading-[1.12] tracking-tight sm:text-5xl">Software Kenyan businesses run on</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--ms-muted)]">
                Kabuor ERP runs the whole business: sales, M-Pesa, stock, payroll and books. Kabuor Dine runs the restaurant: guests order and pay from the table, and the kitchen sees every order at once. Both are built for KRA and for the way business works here.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#demo" className="ms-btn ms-btn-primary">
                  Request a demo
                </a>
                <a href="#products" className="ms-btn ms-btn-secondary">
                  Explore products
                </a>
              </div>
            </div>
            {/* The flagships, as they really look: Kabuor ERP's dashboards, and a guest's Kabuor Dine menu. */}
            <div className="relative mx-auto w-full max-w-xl sm:pr-[14%] sm:pb-8">
              <BrowserShot src="/brand/erp-dashboards.webp" alt="Kabuor ERP dashboards: sales, profit, cash and who owes you, live from the books" address="erp.kabuor-technologies.company" />
              <PhoneShot src="/brand/dine-guest-phone.webp" alt="A guest ordering from the table with Kabuor Dine" className="absolute right-0 bottom-0 hidden w-[28%] sm:block" />
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" aria-labelledby="products-title" className="scroll-mt-20 py-10 sm:py-12">
          <div className="container-x">
            <SectionHead id="products-title" title="Our flagships" text="Kabuor ERP for the whole business, Kabuor Dine for restaurants. One way of working: M-Pesa first, KRA-ready, priced in shillings." />
            <div className="mt-7 grid gap-6 lg:grid-cols-2">
              <ProductTile
                picture={
                  <>
                    <img src="/brand/erp-invoices.webp" alt="" className="absolute top-8 right-[24%] bottom-0 left-8 h-[calc(100%-2rem)] w-[calc(76%-2rem)] rounded-t-md border border-b-0 border-[var(--ms-line)] object-cover object-left-top" />
                    <img src="/brand/erp-invoices-phone.webp" alt="" className="absolute right-8 bottom-0 aspect-[9/16] w-[24%] rounded-t-xl border-[4px] border-b-0 border-[#1b1b1b] bg-[#1b1b1b] object-cover object-top" />
                  </>
                }
                status="Early access · Priced per business, in shillings"
                flagship
                name="Kabuor ERP"
                text="Sales, M-Pesa, stock, payroll and books in one place, with Msaidizi, an assistant you can ask in Kiswahili."
                points={['M-Pesa payments match your invoices by themselves', 'VAT, stock and profit worked out as you go', 'Built for the phone, for your whole team']}
                primary={
                  <a href="#demo" className="ms-btn ms-btn-primary">
                    Request a demo
                  </a>
                }
                more={
                  <Go to="/erp" className="ms-link">
                    Learn more <ChevronRight className="h-4 w-4" />
                  </Go>
                }
              />
              <ProductTile
                picture={
                  <>
                    <img src="/brand/dine-floor.webp" alt="" className="absolute top-8 right-[24%] bottom-0 left-8 h-[calc(100%-2rem)] w-[calc(76%-2rem)] rounded-t-md border border-b-0 border-[var(--ms-line)] object-cover object-left-top" />
                    <img src="/brand/dine-guest-phone.webp" alt="" className="absolute right-8 bottom-0 aspect-[9/16] w-[24%] rounded-t-xl border-[4px] border-b-0 border-[#1b1b1b] bg-[#1b1b1b] object-cover object-top" />
                  </>
                }
                status="New · KSh 3,000 a month per branch"
                flagship
                name="Kabuor Dine"
                text="QR ordering for restaurants, cafés and hotels. Guests order and pay from the table; the kitchen and bar see every order at once."
                points={['A QR menu on every table, with guests’ choices', 'Kitchen and bar screens, and a floor view for waiters', 'M-Pesa at the table, eTIMS receipts, sales in your books']}
                primary={
                  <a href={DINE_URL} target="_blank" rel="noopener noreferrer" className="ms-btn ms-btn-primary">
                    Launch Kabuor Dine
                  </a>
                }
                more={
                  <Go to="/dine" className="ms-link">
                    Learn more <ChevronRight className="h-4 w-4" />
                  </Go>
                }
              />
            </div>
            <h3 className="mt-10 text-sm font-semibold tracking-wide text-[var(--ms-muted)] uppercase">Also from Kabuor</h3>
            <div className="mt-4 grid gap-6">
              <ProductTile
                row
                picture={
                  <>
                    <img src="/brand/work-anjugu-desk.webp" alt="" className="absolute top-8 right-[24%] bottom-0 left-8 h-[calc(100%-2rem)] w-[calc(76%-2rem)] rounded-t-md border border-b-0 border-[var(--ms-line)] object-cover object-top" />
                    <img src="/brand/work-anjugu-shop-phone.webp" alt="" className="absolute right-8 bottom-0 aspect-[9/16] w-[24%] rounded-t-xl border-[4px] border-b-0 border-[#1b1b1b] bg-[#1b1b1b] object-cover object-top" />
                  </>
                }
                status={['Available now', price].filter(Boolean).join(' · ')}
                name="Kabuor Shops"
                text="Your brand’s own online shop. Your products, your colours, M-Pesa checkout. See it before you pay, and go live the same day."
                points={['19 designs that take their colours from your photos', 'Customers pay your own Till or Paybill, with no commission', 'Your own shop link, ready to share on WhatsApp']}
                primary={
                  <Go to="/start" className="ms-btn ms-btn-primary">
                    Start your shop
                  </Go>
                }
                more={
                  <Go to="/shops" className="ms-link">
                    Learn more <ChevronRight className="h-4 w-4" />
                  </Go>
                }
              />
              <ProductTile
                row
                picture={
                  <>
                    <img src="/brand/calibre-equipment.webp" alt="" loading="lazy" className="absolute top-8 right-[24%] bottom-0 left-8 h-[calc(100%-2rem)] w-[calc(76%-2rem)] rounded-t-md border border-b-0 border-[var(--ms-line)] object-cover object-left-top" />
                    <img src="/brand/calibre-scan-phone.webp" alt="" loading="lazy" className="absolute right-8 bottom-0 aspect-[9/16] w-[24%] rounded-t-xl border-[4px] border-b-0 border-[#1b1b1b] bg-[#1b1b1b] object-cover object-top" />
                  </>
                }
                status="New · For hospitals, plant and software systems"
                name="Kabuor Calibre"
                text="Maintenance records behind a QR label. Scan a machine to see whether it can be used, who fixed it last and when it’s next due, in place of the paper book."
                points={['Anyone can scan and report a fault, with no app or account', 'Services and calibrations become jobs when they’re due', 'Once a manager signs off a job, nobody can change the record']}
                primary={
                  <a href={CALIBRE_URL} target="_blank" rel="noopener noreferrer" className="ms-btn ms-btn-primary">
                    Open Kabuor Calibre
                  </a>
                }
                more={
                  <a href={whatsapp(FOUNDER.phone, `Hi ${FOUNDER.first}, I'd like to know more about Kabuor Calibre.`)} target="_blank" rel="noopener noreferrer" className="ms-link">
                    Ask us about it <ChevronRight className="h-4 w-4" />
                  </a>
                }
              />
            </div>
          </div>
        </section>

        {/* Choosing */}
        <section id="choose" aria-labelledby="choose-title" className="scroll-mt-20 border-y border-[var(--ms-line)] bg-[var(--ms-soft)] py-10 sm:py-12">
          <div className="container-x">
            <SectionHead id="choose-title" title="Which one is right for you?" text="Start from what you want to fix." />
            <ul className="mt-7 grid gap-6 md:grid-cols-6">
              {CHOOSE.map((c) => (
                <li key={c.need} className="flex flex-col rounded-lg md:col-span-3 md:last:col-span-6 xl:nth-[-n+3]:col-span-2 xl:last:col-span-3 bg-white p-6 sm:p-8">
                  <p className="text-lg font-semibold leading-snug">“{c.need}”</p>
                  <p className="mt-4 text-sm font-semibold text-[var(--ms-blue)]">{c.product}</p>
                  <p className="mt-1 text-[0.9375rem] text-[var(--ms-muted)]">{c.text}</p>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="ms-link mt-auto pt-5">
                      See {c.product} <ChevronRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Go to={c.to} className="ms-link mt-auto pt-5">
                      See {c.product.replace('Start with ', '')} <ChevronRight className="h-4 w-4" />
                    </Go>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What both are built on */}
        <section aria-labelledby="built-title" className="py-10 sm:py-12">
          <div className="container-x">
            <SectionHead id="built-title" title="Made for how business works in Kenya" />
            <ul className="mt-7 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {SHARED.map((s) => (
                <li key={s.title} className="border-t border-[var(--ms-line)] pt-6">
                  <s.icon className="h-6 w-6 text-[var(--ms-blue)]" strokeWidth={1.75} />
                  <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--ms-muted)]">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Our work: one real shop, then sample designs for other trades */}
        <section id="work" aria-labelledby="work-title" className="scroll-mt-20 bg-[#F5F7FC] py-12 sm:py-16">
          <div className="container-x">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--ms-line)] pb-8">
              <div>
                <p className="text-sm font-semibold text-[var(--ms-blue)]">Our work</p>
                <h2 id="work-title" className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Shops on Kabuor Shops
                </h2>
                <p className="mt-2 max-w-xl text-lg text-[var(--ms-muted)]">
                  Anjugu is a real shop running on Kabuor Shops. The others are templates for other kinds of business: open one to try its sample shop.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {COMPANY_SHOWCASES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveShowcaseId(s.id)}
                    type="button"
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition cursor-pointer ${activeShowcaseId === s.id ? "bg-[var(--ms-blue)] text-white shadow-sm" : "border border-[var(--ms-line)] bg-white text-[var(--ms-ink)] hover:bg-[#EAEFF8]"}`}
                  >
                    {s.category}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div className="relative">
                {activeShowcase.video ? (
                  <div className="overflow-hidden rounded-xl border border-[var(--ms-line)] bg-black shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
                    <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#1A1A1A] px-3.5 py-2.5">
                      <i className="h-2.5 w-2.5 rounded-full bg-[#555]" />
                      <i className="h-2.5 w-2.5 rounded-full bg-[#555]" />
                      <i className="h-2.5 w-2.5 rounded-full bg-[#555]" />
                      <span className="ml-2 rounded bg-white/10 px-2 py-0.5 text-xs text-white/70 font-mono">{activeShowcase.address}</span>
                    </div>
                    <video
                      src={activeShowcase.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="relative sm:pr-[12%] sm:pb-6">
                    <BrowserShot src={activeShowcase.img} alt={activeShowcase.headline} address={activeShowcase.address} />
                    {activeShowcase.phoneImg && (
                      <PhoneShot src={activeShowcase.phoneImg} alt="Shop on phone" className="absolute right-0 bottom-0 hidden w-[26%] sm:block" />
                    )}
                  </div>
                )}
              </div>

              <div>
                <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: activeShowcase.accent + "15", color: activeShowcase.accent }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: activeShowcase.accent }} />
                  {activeShowcase.tag}
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {activeShowcase.headline}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--ms-muted)] sm:text-lg">
                  {activeShowcase.desc}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {activeShowcase.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm sm:text-base">
                      <span className="text-[#0F7A3D] font-bold">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-4">
                  {activeShowcase.demoPath && (
                    <Go reload to={activeShowcase.demoPath} className="ms-btn bg-[#1A1A1A] text-white hover:bg-black shadow-md">
                      Try the sample shop
                    </Go>
                  )}
                  <Go to="/shops" className="ms-btn ms-btn-primary">
                    Get a shop like this
                  </Go>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container-x py-10 sm:py-12">
          <DemoRequest info={info} product="erp" className="[&>div]:rounded-lg [&>div]:ring-[var(--ms-line)]" />
        </div>

        {/* Our story: why the company exists and where each product came from, with the founder who started it. */}
        <section id="founder" aria-labelledby="founder-title" className="scroll-mt-20 border-t border-[var(--ms-line)] bg-[#F5F7FC] py-12 sm:py-16">
          <div className="container-x grid items-center gap-10 lg:grid-cols-[20rem_1fr] lg:gap-14">
            <img src="/brand/founder-rooney-portrait.webp" alt={`${FOUNDER.name}, founder and CEO of Kabuor Technologies`} width="720" height="900" loading="lazy" className="aspect-[4/5] w-full max-w-xs rounded-lg border border-[var(--ms-line)] object-cover object-top lg:max-w-none" />
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[var(--ms-blue)]">Our story</p>
              <h2 id="founder-title" className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Our own products, for our own problems, for our own people</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-[var(--ms-muted)]">
                <p>
                  Kabuor Technologies builds Kenyan software from the ground up, and we believe a system has to change something for the community around it: skills for young Kenyans, jobs, and change families can feel.
                </p>
                <p>
                  Kabuor ERP began with a question: after years of Silicon Valley software running Kenyan industry, what if we built our own? Kabuor Dine began at an African MICE summit in Mombasa, with hoteliers asking what creates waste and how a hotel can run on data.
                </p>
              </div>
              <figure className="mt-6 border-l-4 border-[var(--ms-blue)] pl-5">
                <blockquote className="text-xl font-semibold leading-snug">“If a cause is as good as its inspiration, we should chase it.”</blockquote>
                <figcaption className="mt-2 text-sm text-[var(--ms-muted)]">
                  {FOUNDER.name}, {FOUNDER.title}
                </figcaption>
              </figure>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link to="/about-founder" className="ms-btn ms-btn-secondary">
                  Read the full story
                </Link>
                <a href="/brand/kabuor-technologies-company-profile.pdf" download className="ms-link">
                  Company profile (PDF)
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Who we are */}
        <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-[var(--ms-line)] py-10 sm:py-12">
          <div className="container-x">
            <div>
              <SectionHead id="about-title" title="About Kabuor Technologies" />
              <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-[var(--ms-muted)]">
                <p>We build the software Kenyan businesses run on, starting from how they really work: collecting payments by M-Pesa, staying right with KRA, and talking to customers on WhatsApp.</p>
                <p>We’re a fully remote team based on Ngong Road, Nairobi. Kabuor Technologies Ltd is being incorporated.</p>
              </div>
              <dl className="mt-6 grid max-w-2xl gap-6 border-t border-[var(--ms-line)] pt-6 sm:grid-cols-2">
                {[
                  ['Kabuor ERP', 'The whole business in one place (flagship)'],
                  ['Kabuor Dine', 'QR ordering for restaurants (flagship)'],
                  ['Kabuor Shops', 'Online shops for Kenyan brands'],
                  ['Kabuor Calibre', 'Maintenance records behind a QR label'],
                  ['Kabuor Builds', 'Websites we design and build for you'],
                ].map(([t, d]) => (
                  <div key={t}>
                    <dt className="font-semibold">{t}</dt>
                    <dd className="mt-1 text-[0.9375rem] text-[var(--ms-muted)]">{d}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex flex-col items-start gap-4 rounded-lg bg-[var(--ms-soft)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <h3 className="text-xl font-semibold">We’re hiring</h3>
                  <p className="mt-1 text-[0.9375rem] text-[var(--ms-muted)]">Engineers, designers and young builders who want to make software for African businesses.</p>
                </div>
                <Link to="/careers" className="ms-btn ms-btn-secondary shrink-0">
                  See open roles
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* A person to talk to */}
        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-[var(--ms-ink)] py-10 text-white sm:py-12">
          <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div>
                <h2 id="contact-title" className="text-2xl font-semibold sm:text-3xl">
                  Not sure where to start?
                </h2>
                <p className="mt-1 text-white/75">Tell us about your business. You’ll reach {FOUNDER.first}, our founder, directly.</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href={whatsapp(FOUNDER.phone, `Hi ${FOUNDER.first}, I'd like to talk about my business.`)} target="_blank" rel="noreferrer" className="ms-btn bg-white text-[var(--ms-ink)] hover:bg-[#e6e6e6]">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp {FOUNDER.phone}
              </a>
              <a href={`mailto:${FOUNDER.email}`} className="ms-btn border border-white/60 text-white hover:bg-white/10">
                Email us <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
    </CorporatePage>
  );
}





