import {FormEvent, useMemo, useState} from 'react';
import {Check, Download, MessageSquare, RotateCcw} from 'lucide-react';
import {COMPANY_INFO, SERVICES, ServiceId} from '../data/servicesData';

interface ProjectEstimatorFormProps {
  selectedServices: ServiceId[];
  onToggleService: (id: ServiceId) => void;
}

interface ConfigState {
  systemScope: string;
  cctvPoints: string;
  serverTopology: string;
  hardwareUnits: string;
}

interface SubmittedBrief {
  referenceCode: string;
  submittedAt: string;
  nama: string;
  perusahaan: string;
  email: string;
  telepon: string;
  kota: string;
  catatan: string;
  services: ServiceId[];
  config: ConfigState;
  timelineSummary: string;
}

const STORAGE_KEY = 'lbpartners_last_brief_v1';

export function ProjectEstimatorForm({
  selectedServices,
  onToggleService,
}: ProjectEstimatorFormProps) {
  const [config, setConfig] = useState<ConfigState>({
    systemScope: 'Website Jasa / Company Profile',
    cctvPoints: '9–16 Titik Kamera',
    serverTopology: 'Server Lokal + Backup Terjadwal',
    hardwareUnits: '11–30 Unit Komputer, Laptop & Jaringan',
  });

  const [nama, setNama] = useState('');
  const [perusahaan, setPerusahaan] = useState('');
  const [email, setEmail] = useState('');
  const [telepon, setTelepon] = useState('');
  const [kota, setKota] = useState('Jabodetabek');
  const [catatan, setCatatan] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedBrief, setSubmittedBrief] = useState<SubmittedBrief | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedBrief) : null;
    } catch {
      return null;
    }
  });

  const timelineSummary = useMemo(() => {
    if (selectedServices.length === 0) return 'Pilih minimal 1 layanan untuk melihat estimasi';
    if (selectedServices.includes('sistem')) {
      return selectedServices.length > 1
        ? '4–8 Minggu (Pengembangan sistem & implementasi infrastruktur)'
        : '2–8 Minggu (Konsultasi, desain, pengembangan & pengujian)';
    }
    if (selectedServices.includes('server')) {
      return '1–3 Minggu (Analisis, instalasi server/jaringan & uji backup)';
    }
    return '3–10 Hari Kerja (Perencanaan, pengadaan/instalasi & serah terima)';
  }, [selectedServices]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (selectedServices.length === 0) {
      nextErrors.services = 'Pilih minimal satu layanan yang dibutuhkan.';
    }
    if (nama.trim().length < 2) {
      nextErrors.nama = 'Masukkan nama lengkap Anda.';
    }
    if (perusahaan.trim().length < 2) {
      nextErrors.perusahaan = 'Masukkan nama jasa, organisasi, atau instansi.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }
    const cleanPhone = telepon.replace(/[\s\-()]/g, '');
    if (!/^(\+?62|0)[0-9]{8,13}$/.test(cleanPhone)) {
      nextErrors.telepon = 'Masukkan nomor telepon atau WhatsApp aktif (contoh: 081234567890).';
    }
    if (kota.trim().length < 2) {
      nextErrors.kota = 'Masukkan kota atau lokasi pekerjaan.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const now = new Date();
    const referenceCode = `LBP-${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const brief: SubmittedBrief = {
      referenceCode,
      submittedAt: now.toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      nama: nama.trim(),
      perusahaan: perusahaan.trim(),
      email: email.trim(),
      telepon: telepon.trim(),
      kota: kota.trim(),
      catatan: catatan.trim(),
      services: selectedServices,
      config,
      timelineSummary,
    };

    setSubmittedBrief(brief);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(brief));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const buildWhatsappLink = (brief: SubmittedBrief) => {
    const serviceNames = SERVICES.filter((s) => brief.services.includes(s.id))
      .map((s) => s.title)
      .join(', ');
    const text = `Halo tim LB PARTNERS, saya ${brief.nama} dari ${brief.perusahaan} (${brief.kota}). Saya ingin berkonsultasi mengenai: ${serviceNames}. Ref: ${brief.referenceCode}.`;
    return `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(text)}`;
  };

  const handleDownloadSummary = (brief: SubmittedBrief) => {
    const selectedTitles = SERVICES.filter((s) => brief.services.includes(s.id))
      .map((s) => `- ${s.title}`)
      .join('\n');

    const lines = [
      'RINGKASAN KONSULTASI — LB PARTNERS',
      `Nomor Referensi : ${brief.referenceCode}`,
      `Tanggal Kirim   : ${brief.submittedAt}`,
      '',
      'DATA PEMOHON',
      `Nama            : ${brief.nama}`,
      `Jasa            : ${brief.perusahaan}`,
      `Email           : ${brief.email}`,
      `WhatsApp/Telp   : ${brief.telepon}`,
      `Lokasi          : ${brief.kota}`,
      '',
      'LAYANAN DIPILIH',
      selectedTitles,
      '',
      'PARAMETER KEBUTUHAN',
      brief.services.includes('sistem') ? `- IT System Development : ${brief.config.systemScope}` : '',
      brief.services.includes('cctv') ? `- CCTV & Security       : ${brief.config.cctvPoints}` : '',
      brief.services.includes('server')
        ? `- Server & Network      : ${brief.config.serverTopology}`
        : '',
      brief.services.includes('pengadaan')
        ? `- IT Equipment          : ${brief.config.hardwareUnits}`
        : '',
      `Estimasi Durasi : ${brief.timelineSummary}`,
      '',
      'CATATAN TAMBAHAN',
      brief.catatan || '-',
      '',
      COMPANY_INFO.whatsappDisplay || COMPANY_INFO.email
        ? `Kontak Resmi LB PARTNERS: WhatsApp ${COMPANY_INFO.whatsappDisplay || '-'} | Email ${COMPANY_INFO.email || '-'}`
        : 'LB PARTNERS — Technology Solutions Partner',
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([lines], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Konsultasi_${brief.referenceCode}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setErrors({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  if (submittedBrief) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs text-[#2563EB]">
              Konsultasi Tercatat · Ref.{' '}
              <span className="tabular-nums text-slate-950">{submittedBrief.referenceCode}</span>
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-slate-950 sm:text-3xl">
              Ringkasan Kebutuhan Anda Telah Disimpan
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Tim LB PARTNERS akan meninjau kebutuhan {submittedBrief.nama} ({submittedBrief.perusahaan}) untuk tahap analisis, spesifikasi, dan penjadwalan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {COMPANY_INFO.whatsappHref && (
              <a
                href={buildWhatsappLink(submittedBrief)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
              >
                <MessageSquare className="h-4 w-4" />
                Kirim via WhatsApp
              </a>
            )}
            <button
              type="button"
              onClick={() => handleDownloadSummary(submittedBrief)}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Unduh Ringkasan
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Buat Baru
            </button>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-slate-500">Layanan Terpilih</dt>
            <dd className="mt-2 space-y-1.5 text-sm font-medium text-slate-950">
              {SERVICES.filter((s) => submittedBrief.services.includes(s.id)).map((s) => (
                <div key={s.id} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#2563EB]" strokeWidth={2} />
                  <span>{s.title}</span>
                </div>
              ))}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Kontak &amp; Lokasi</dt>
            <dd className="mt-2 space-y-1 text-sm text-slate-700 tabular-nums">
              <p>{submittedBrief.email}</p>
              <p>{submittedBrief.telepon}</p>
              <p>{submittedBrief.kota}</p>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Estimasi Durasi Pengerjaan</dt>
            <dd className="mt-2 text-sm font-semibold text-slate-950 tabular-nums">
              {submittedBrief.timelineSummary}
            </dd>
            <p className="mt-1 text-xs text-slate-500">Dibuat pada {submittedBrief.submittedAt}</p>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 gap-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 lg:grid-cols-12"
    >
      <div className="space-y-6 lg:col-span-5 lg:border-r lg:border-slate-200 lg:pr-10">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-950">
            1. Pilih Layanan yang Dibutuhkan
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Pilih satu atau lebih layanan untuk menentukan ruang lingkup konsultasi Anda.
          </p>
        </div>

        <div className="space-y-2.5">
          {SERVICES.map((service) => {
            const active = selectedServices.includes(service.id);
            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleService(service.id)}
                className={`flex w-full items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'border-[#2563EB] bg-white shadow-xs'
                    : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div>
                  <span className="block text-sm font-semibold text-slate-950">
                    <span className="mr-2 font-mono text-xs text-[#2563EB]">{service.index}</span>
                    {service.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {service.categoryLabel} · {service.timelineEstimate}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    active
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5" strokeWidth={2.2} />}
                </span>
              </button>
            );
          })}
        </div>
        {errors.services && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {errors.services}
          </p>
        )}

        {selectedServices.length > 0 && (
          <div className="space-y-4 pt-1">
            <h4 className="text-xs font-semibold tracking-wide text-slate-500">
              Kebutuhan Teknis Awal
            </h4>

            {selectedServices.includes('sistem') && (
              <div>
                <label htmlFor="cfg-sistem" className="block text-xs font-medium text-slate-600">
                  Cakupan IT System Development
                </label>
                <select
                  id="cfg-sistem"
                  value={config.systemScope}
                  onChange={(e) => setConfig({...config, systemScope: e.target.value})}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-[#2563EB] focus:outline-none"
                >
                  <option>Website Jasa / Company Profile</option>
                  <option>Landing Page &amp; Portal Bisnis</option>
                  <option>Sistem Informasi Internal &amp; Pengembangan Sistem Digital</option>
                </select>
              </div>
            )}

            {selectedServices.includes('cctv') && (
              <div>
                <label htmlFor="cfg-cctv" className="block text-xs font-medium text-slate-600">
                  Skala CCTV &amp; Security System
                </label>
                <select
                  id="cfg-cctv"
                  value={config.cctvPoints}
                  onChange={(e) => setConfig({...config, cctvPoints: e.target.value})}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-[#2563EB] focus:outline-none"
                >
                  <option>4–8 Titik Kamera</option>
                  <option>9–16 Titik Kamera</option>
                  <option>17–32 Titik Kamera</option>
                  <option>Pemeliharaan &amp; Konfigurasi Ulang CCTV Eksisting</option>
                </select>
              </div>
            )}

            {selectedServices.includes('server') && (
              <div>
                <label htmlFor="cfg-server" className="block text-xs font-medium text-slate-600">
                  Cakupan Server &amp; Network Infrastructure
                </label>
                <select
                  id="cfg-server"
                  value={config.serverTopology}
                  onChange={(e) => setConfig({...config, serverTopology: e.target.value})}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-[#2563EB] focus:outline-none"
                >
                  <option>Server Lokal + Backup Terjadwal</option>
                  <option>Cloud Server &amp; Keamanan Jaringan</option>
                  <option>Konfigurasi Jaringan Komputer &amp; Pengaturan Router</option>
                </select>
              </div>
            )}

            {selectedServices.includes('pengadaan') && (
              <div>
                <label
                  htmlFor="cfg-pengadaan"
                  className="block text-xs font-medium text-slate-600"
                >
                  Cakupan IT Equipment &amp; Procurement
                </label>
                <select
                  id="cfg-pengadaan"
                  value={config.hardwareUnits}
                  onChange={(e) => setConfig({...config, hardwareUnits: e.target.value})}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-[#2563EB] focus:outline-none"
                >
                  <option>1–10 Unit Komputer, Laptop &amp; Printer Kantor</option>
                  <option>11–30 Unit Komputer, Laptop &amp; Jaringan</option>
                  <option>Pengadaan Router, Perangkat Jaringan &amp; Konfigurasi</option>
                </select>
              </div>
            )}
          </div>
        )}

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <span className="block text-xs font-medium text-slate-500">
            Estimasi Durasi Implementasi
          </span>
          <span className="mt-1 block text-sm font-semibold text-slate-950 tabular-nums">
            {timelineSummary}
          </span>
        </div>
      </div>

      <div className="space-y-5 border-t border-slate-200 pt-6 lg:col-span-7 lg:border-t-0 lg:pt-0">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-950">
            2. Ceritakan Kebutuhan Teknologi Anda
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Konsultasikan kebutuhan IT bisnis Anda bersama tim LB PARTNERS untuk analisis spesifikasi dan anggaran.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="field-nama" className="block text-xs font-medium text-slate-600">
              Nama Lengkap
            </label>
            <input
              id="field-nama"
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Hendra Wijaya"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
            {errors.nama && <p className="mt-1 text-xs text-red-700">{errors.nama}</p>}
          </div>

          <div>
            <label
              htmlFor="field-perusahaan"
              className="block text-xs font-medium text-slate-600"
            >
              Nama Jasa / Organisasi
            </label>
            <input
              id="field-perusahaan"
              type="text"
              value={perusahaan}
              onChange={(e) => setPerusahaan(e.target.value)}
              placeholder="Contoh: PT Nusantara Digital"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
            {errors.perusahaan && (
              <p className="mt-1 text-xs text-red-700">{errors.perusahaan}</p>
            )}
          </div>

          <div>
            <label htmlFor="field-email" className="block text-xs font-medium text-slate-600">
              Email
            </label>
            <input
              id="field-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@jasa.id"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="field-telepon" className="block text-xs font-medium text-slate-600">
              Nomor WhatsApp / Telepon
            </label>
            <input
              id="field-telepon"
              type="tel"
              value={telepon}
              onChange={(e) => setTelepon(e.target.value)}
              placeholder="08xx-xxxx-xxxx"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 tabular-nums placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
            {errors.telepon && <p className="mt-1 text-xs text-red-700">{errors.telepon}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="field-kota" className="block text-xs font-medium text-slate-600">
            Lokasi / Kota
          </label>
          <input
            id="field-kota"
            type="text"
            value={kota}
            onChange={(e) => setKota(e.target.value)}
            placeholder="Jakarta, Bekasi, Tangerang, atau kota lainnya"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
          />
          {errors.kota && <p className="mt-1 text-xs text-red-700">{errors.kota}</p>}
        </div>

        <div>
          <label htmlFor="field-catatan" className="block text-xs font-medium text-slate-600">
            Kendala atau Kebutuhan Saat Ini (Opsional)
          </label>
          <textarea
            id="field-catatan"
            rows={3}
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
            placeholder="Jelaskan singkat kebutuhan website, sistem internal, jumlah titik CCTV, kondisi jaringan/server, atau perangkat yang dibutuhkan..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Spesifikasi, biaya, dan ruang lingkup dikomunikasikan secara transparan.
          </p>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#2563EB] px-6 py-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer"
          >
            Simpan &amp; Lanjutkan Konsultasi
          </button>
        </div>
      </div>
    </form>
  );
}
