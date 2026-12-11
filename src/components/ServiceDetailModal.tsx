import {useEffect} from 'react';
import {Check, X} from 'lucide-react';
import {ServiceId, ServiceItem} from '../data/servicesData';
import {ResilientImage} from './ResilientImage';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  isSelected: boolean;
  onClose: () => void;
  onSelectForQuote: (serviceId: ServiceId) => void;
}

export function ServiceDetailModal({
  service,
  isSelected,
  onClose,
  onSelectForQuote,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-service-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-xs text-[#2563EB]">
              {service.index} {service.categoryLabel} · {service.timelineEstimate}
            </p>
            <h3
              id="modal-service-title"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Tutup rincian layanan"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <ResilientImage
              src={service.image}
              alt={service.imageAlt}
              fallbackTitle={service.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-2">
            <p className="text-base font-semibold leading-relaxed text-slate-950">
              {service.summary}
            </p>
            <p className="text-sm leading-relaxed text-slate-600">{service.description}</p>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-slate-500">
              Ruang Lingkup Layanan
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-slate-500">
              Standar Implementasi
            </h4>
            <dl className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70 px-4">
              {service.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                >
                  <dt className="text-xs font-medium text-slate-500">{spec.label}</dt>
                  <dd className="text-sm font-medium text-slate-950 tabular-nums">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
            <p className="max-w-sm text-xs leading-relaxed text-slate-500">{service.idealFor}</p>
            <button
              type="button"
              onClick={() => {
                onSelectForQuote(service.id);
                onClose();
              }}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#2563EB] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isSelected ? 'Lanjut ke Konsultasi' : 'Pilih untuk Konsultasi'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
