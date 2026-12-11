import {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  Instagram,
  Mail,
  MessageSquare,
} from 'lucide-react';
import {
  ABOUT_PRINCIPLES,
  CLIENT_SEGMENTS,
  COMMITMENTS,
  COMPANY_INFO,
  HERO_IMAGE,
  MISSION_LIST,
  PORTFOLIO_ITEMS,
  PROCESS_STEPS,
  SERVICES,
  ServiceId,
  ServiceItem,
  VISION_TEXT,
  WHY_CHOOSE_ITEMS,
} from './data/servicesData';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {ServiceDetailModal} from './components/ServiceDetailModal';
import {ProjectEstimatorForm} from './components/ProjectEstimatorForm';

type PortfolioFilter = 'all' | ServiceId;

export default function App() {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['sistem']);
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('all');
  const shouldReduceMotion = useReducedMotion();

  const scrollToContact = () => {
    const el = document.getElementById('kontak');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleToggleService = (id: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectForQuote = (id: ServiceId) => {
    setSelectedServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
    scrollToContact();
  };

  const filteredPortfolio =
    portfolioFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.serviceId === portfolioFilter);

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header onRequestQuote={scrollToContact} />

      <main>
        {/* Modern Obsidian Hero with Subtle Engineering Grid & Cobalt Accent */}
        <section className="relative overflow-hidden bg-[#090D16] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_45%,transparent_85%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.18),_transparent_55%)]"
          />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div className="space-y-6">
                  <p className="font-mono text-xs font-medium tracking-wider text-[#60A5FA]">
                    {COMPANY_INFO.legalEntity} · {COMPANY_INFO.tagline}
                  </p>

                  <h1
                    style={{textWrap: 'balance'}}
                    className="font-display text-[clamp(2.6rem,4.7vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white"
                  >
                    Teknologi yang <span className="text-[#60A5FA]">memahami</span> kebutuhan bisnis.
                  </h1>

                  <p className="max-w-lg text-[15px] leading-[1.75] text-slate-300">
                    LB PARTNERS adalah jasa penyedia layanan teknologi informasi yang membantu bisnis dan organisasi membangun sistem yang efektif, aman, dan efisien sesuai kebutuhan nyata.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-[#2563EB] px-6 py-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] cursor-pointer"
                  >
                    Konsultasikan Kebutuhan IT
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#layanan"
                    className="inline-flex min-h-11 items-center rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.08] hover:text-white whitespace-nowrap shrink-0"
                  >
                    Jelajahi Layanan
                  </a>
                </div>
              </div>

              <motion.div
                initial={shouldReduceMotion ? false : {opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
                className="lg:col-span-6"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-900 lg:aspect-auto lg:h-full">
                  <ResilientImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fallbackTitle="LB PARTNERS — Technology Solutions Partner"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D16]/70 via-transparent to-transparent"
                  />
                </div>
              </motion.div>
            </div>

            {/* Modern Bento KPI Strip */}
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-display text-2xl font-semibold text-white tabular-nums">
                  04 Layanan
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Sistem, CCTV, Server, &amp; Pengadaan IT
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-display text-2xl font-semibold text-white tabular-nums">
                  05 Tahap
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Konsultasi hingga Support Berkelanjutan
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-display text-2xl font-semibold text-white tabular-nums">
                  Transparan
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Spesifikasi, Biaya, &amp; Dokumentasi Jelas
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-display text-2xl font-semibold text-white tabular-nums">
                  Tepat Guna
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Solusi Sesuai Kebutuhan &amp; Anggaran
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 01. Tentang Kami & 02. Visi & Misi — Modern Bento Split */}
        <section id="tentang" className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* 01. Tentang Kami */}
              <div className="space-y-8 lg:col-span-7">
                <div>
                  <p className="font-mono text-xs font-medium text-[#2563EB]">01. Tentang Kami</p>
                  <h2
                    style={{textWrap: 'balance'}}
                    className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-slate-950"
                  >
                    Teknologi yang memberikan solusi nyata.
                  </h2>
                </div>

                <div className="space-y-4 text-[15px] leading-[1.75] text-slate-600">
                  <p>
                    LB PARTNERS adalah jasa penyedia layanan teknologi informasi yang berfokus membantu bisnis dan organisasi membangun sistem teknologi yang lebih efektif, aman, dan efisien.
                  </p>
                  <p>
                    Kami memahami bahwa setiap bisnis memiliki kebutuhan dan tantangan yang berbeda. Karena itu, kami menghadirkan layanan teknologi yang dirancang berdasarkan kebutuhan pelanggan, bukan sekadar menawarkan produk atau mengikuti tren teknologi.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                  <p className="font-display text-lg font-medium leading-relaxed text-slate-950">
                    “Kami percaya bahwa teknologi terbaik adalah teknologi yang memberikan manfaat nyata bagi penggunanya.”
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                    Prinsip kami
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ABOUT_PRINCIPLES.map((principle, idx) => (
                      <li
                        key={principle}
                        className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-950"
                      >
                        <span className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{principle}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 02. Visi & Misi Dark Bento Folio */}
              <div className="rounded-2xl bg-[#0F172A] p-8 text-white sm:p-10 lg:col-span-5">
                <p className="font-mono text-xs font-medium text-[#60A5FA]">02. Visi &amp; Misi</p>

                <div className="mt-6 space-y-8">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">Visi</h3>
                    <p className="mt-3 text-sm leading-[1.75] text-slate-300">{VISION_TEXT}</p>
                  </div>

                  <div className="border-t border-white/15 pt-7">
                    <h3 className="font-display text-2xl font-semibold text-white">Misi</h3>
                    <ol className="mt-4 space-y-3.5">
                      {MISSION_LIST.map((mission, index) => (
                        <li
                          key={mission}
                          className="flex items-start gap-3.5 text-sm leading-relaxed text-slate-200"
                        >
                          <span className="mt-0.5 font-mono text-xs text-[#60A5FA] tabular-nums">
                            0{index + 1}.
                          </span>
                          <span>{mission}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03. Layanan Kami & 04. Detail Layanan — Modern 2-Column Bento Cards */}
        <section id="layanan" className="border-y border-slate-200 bg-[#F8FAFC] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-medium text-[#2563EB]">
                  03. Layanan Kami · 04. Detail Layanan
                </p>
                <h2
                  style={{textWrap: 'balance'}}
                  className="mt-2 max-w-2xl font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-slate-950"
                >
                  Empat layanan utama, satu tujuan: memberikan solusi teknologi.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate-600">
                Setiap layanan dirancang sesuai kebutuhan operasional dan anggaran pelanggan, mulai dari pengembangan sistem digital hingga pengadaan perangkat IT.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {SERVICES.map((service) => {
                const isSelected = selectedServices.includes(service.id);

                return (
                  <article
                    key={service.id}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60 sm:p-8"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                        <ResilientImage
                          src={service.image}
                          alt={service.imageAlt}
                          fallbackTitle={service.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="pt-6">
                        <p className="font-mono text-xs font-medium text-[#2563EB]">
                          {service.index} {service.categoryLabel} · {service.timelineEstimate}
                        </p>

                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                          {service.title}
                        </h3>

                        <p className="mt-3 text-[15px] font-medium leading-relaxed text-slate-900">
                          {service.summary}
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {service.description}
                        </p>

                        <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-slate-200 pt-5 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                                strokeWidth={2}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                      <button
                        type="button"
                        onClick={() => setActiveModalService(service)}
                        className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-slate-950 transition-colors hover:text-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Lihat Detail Layanan
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleService(service.id)}
                        className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                            : 'border border-slate-300 bg-white text-slate-950 hover:bg-slate-50'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Dipilih untuk Konsultasi
                          </>
                        ) : (
                          'Pilih untuk Konsultasi'
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 05. Proses Kerja — Connected Modern Stepper */}
        <section id="proses" className="bg-[#090D16] py-24 text-white sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium text-[#60A5FA]">05. Proses Kerja</p>
              <h2
                style={{textWrap: 'balance'}}
                className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white"
              >
                Lima langkah menuju solusi yang tepat.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-5">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div>
                    <p className="font-mono text-sm font-medium text-[#60A5FA] tabular-nums">
                      {step.index}
                    </p>
                    <h3 className="mt-4 font-display text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06. Portofolio & Pengalaman */}
        <section id="portofolio" className="border-b border-slate-200 bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-medium text-[#2563EB]">
                  06. Portofolio &amp; Pengalaman
                </p>
                <h2
                  style={{textWrap: 'balance'}}
                  className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-slate-950"
                >
                  Setiap pekerjaan adalah bukti komitmen kami.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
                  Dokumentasi pekerjaan instalasi CCTV, pembuatan website, instalasi server, konfigurasi jaringan, dan pengadaan perangkat IT lengkap dengan kebutuhan pelanggan, solusi, dan hasil implementasi.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter portofolio pekerjaan"
                className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 shrink-0"
              >
                {[
                  {id: 'all', label: 'Semua'},
                  {id: 'cctv', label: 'CCTV'},
                  {id: 'sistem', label: 'Website & Sistem'},
                  {id: 'server', label: 'Server & Jaringan'},
                  {id: 'pengadaan', label: 'Pengadaan IT'},
                ].map((tab) => {
                  const active = portfolioFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPortfolioFilter(tab.id as PortfolioFilter)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredPortfolio.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-200">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="pt-6">
                    <p className="font-mono text-xs font-medium text-[#2563EB]">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">{item.client}</p>

                    <dl className="mt-6 divide-y divide-slate-200 border-t border-slate-200 text-sm">
                      <div className="py-3.5">
                        <dt className="text-xs font-medium text-slate-500">Kebutuhan Pelanggan</dt>
                        <dd className="mt-1 leading-relaxed text-slate-700">{item.customerNeed}</dd>
                      </div>
                      <div className="py-3.5">
                        <dt className="text-xs font-medium text-slate-500">
                          Solusi yang Diberikan
                        </dt>
                        <dd className="mt-1 leading-relaxed text-slate-700">
                          {item.solutionGiven}
                        </dd>
                      </div>
                      <div className="pt-3.5">
                        <dt className="text-xs font-medium text-slate-500">Hasil Implementasi</dt>
                        <dd className="mt-1 font-semibold leading-relaxed text-slate-950">
                          {item.implementationResult}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 07. Mengapa Memilih LB PARTNERS */}
        <section id="komitmen" className="border-b border-slate-200 bg-[#F8FAFC] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium text-[#2563EB]">
                07. Mengapa Memilih LB Partners?
              </p>
              <h2
                style={{textWrap: 'balance'}}
                className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-slate-950"
              >
                Bukan sekadar penyedia jasa, tetapi mitra teknologi.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.index}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    {item.index}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08. Komitmen Kami & 09. Klien & Kolaborasi — Dual Bento Modules */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="rounded-2xl bg-[#090D16] p-8 text-white sm:p-12">
              <p className="font-mono text-xs font-medium text-[#60A5FA]">08. Komitmen Kami</p>
              <h2
                style={{textWrap: 'balance'}}
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                Membangun kepercayaan melalui kualitas pelayanan.
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                LB PARTNERS berkomitmen memberikan pelayanan yang mengutamakan:
              </p>
              <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 sm:p-12">
              <p className="font-mono text-xs font-medium text-[#2563EB]">
                09. Klien &amp; Kolaborasi
              </p>
              <h2
                style={{textWrap: 'balance'}}
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
              >
                Bertumbuh bersama melalui teknologi.
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                LB PARTNERS terbuka untuk bekerja sama dengan:
              </p>
              <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {CLIENT_SEGMENTS.map((seg) => (
                  <li key={seg} className="flex items-start gap-2.5 text-sm text-slate-950">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      strokeWidth={2}
                    />
                    <span>{seg}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 10. Hubungi Kami & Form Konsultasi */}
        <section id="kontak" className="border-t border-slate-200 bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs font-medium text-[#2563EB]">10. Hubungi Kami</p>
                <h2
                  style={{textWrap: 'balance'}}
                  className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-slate-950"
                >
                  Ceritakan kebutuhan teknologi Anda. Kami siap membantu.
                </h2>
                <p className="mt-3 max-w-xl text-sm text-slate-600">
                  Konsultasikan kebutuhan IT bisnis Anda bersama tim LB PARTNERS.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {COMPANY_INFO.whatsappHref ? (
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3.5 text-sm transition-colors hover:border-[#2563EB]"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0 text-[#2563EB]" strokeWidth={1.8} />
                    <div>
                      <span className="block text-[11px] font-medium text-slate-500">WhatsApp</span>
                      <span className="font-mono text-sm font-medium text-slate-950 tabular-nums">
                        {COMPANY_INFO.whatsappDisplay}
                      </span>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3.5 text-sm">
                    <MessageSquare className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.8} />
                    <div>
                      <span className="block text-[11px] font-medium text-slate-500">WhatsApp</span>
                      <span className="font-mono text-sm font-medium text-slate-400">—</span>
                    </div>
                  </div>
                )}

                {COMPANY_INFO.email ? (
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3.5 text-sm transition-colors hover:border-[#2563EB]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" strokeWidth={1.8} />
                    <div>
                      <span className="block text-[11px] font-medium text-slate-500">Email</span>
                      <span className="text-sm font-medium text-slate-950">
                        {COMPANY_INFO.email}
                      </span>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3.5 text-sm">
                    <Mail className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.8} />
                    <div>
                      <span className="block text-[11px] font-medium text-slate-500">Email</span>
                      <span className="text-sm font-medium text-slate-400">—</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <ProjectEstimatorForm
              selectedServices={selectedServices}
              onToggleService={handleToggleService}
            />
          </div>
        </section>
      </main>

      {/* Modern Obsidian Footer */}
      <footer className="bg-[#090D16] py-20 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-base font-bold tracking-tight text-white">
                {COMPANY_INFO.brand} – {COMPANY_INFO.tagline}
              </p>
              <p className="mt-4 max-w-sm text-base font-medium leading-relaxed text-slate-300">
                {COMPANY_INFO.closingTagline}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wider text-white">Layanan Utama</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a href="#layanan" className="transition-colors hover:text-[#60A5FA]">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wider text-white">Kontak Resmi</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li className="flex items-center gap-2.5 tabular-nums">
                  <MessageSquare className="h-4 w-4 text-slate-500" strokeWidth={1.6} />
                  {COMPANY_INFO.whatsappHref ? (
                    <a
                      href={COMPANY_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#60A5FA]"
                    >
                      WhatsApp: {COMPANY_INFO.whatsappDisplay}
                    </a>
                  ) : (
                    <span className="text-slate-500">WhatsApp: —</span>
                  )}
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-slate-500" strokeWidth={1.6} />
                  {COMPANY_INFO.email ? (
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="transition-colors hover:text-[#60A5FA]"
                    >
                      Email: {COMPANY_INFO.email}
                    </a>
                  ) : (
                    <span className="text-slate-500">Email: —</span>
                  )}
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-slate-500" strokeWidth={1.6} />
                  {COMPANY_INFO.websiteHref ? (
                    <a
                      href={COMPANY_INFO.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#60A5FA]"
                    >
                      Website: {COMPANY_INFO.website}
                    </a>
                  ) : (
                    <span className="text-slate-500">Website: —</span>
                  )}
                </li>
                <li className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-slate-500" strokeWidth={1.6} />
                  {COMPANY_INFO.instagramHref ? (
                    <a
                      href={COMPANY_INFO.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#60A5FA]"
                    >
                      Instagram: {COMPANY_INFO.instagram}
                    </a>
                  ) : (
                    <span className="text-slate-500">Instagram: —</span>
                  )}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.brand}. Seluruh hak cipta dilindungi.
            </p>
            <p>
              IT System Development · CCTV &amp; Security System · Server &amp; Network Infrastructure · IT Equipment &amp; Procurement
            </p>
          </div>
        </div>
      </footer>

      <ServiceDetailModal
        service={activeModalService}
        isSelected={
          activeModalService ? selectedServices.includes(activeModalService.id) : false
        }
        onClose={() => setActiveModalService(null)}
        onSelectForQuote={handleSelectForQuote}
      />
    </div>
  );
}
