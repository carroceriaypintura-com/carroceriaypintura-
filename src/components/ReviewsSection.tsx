import { Star } from 'lucide-react';
import { Language } from '../types';
import { BUSINESS_INFO } from '../data/content';

export default function ReviewsSection({ lang }: { lang: Language }) {
  return (
    <section id="resenas" className="py-8 sm:py-12 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl glass-panel p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl font-bold">
            {lang === 'es' ? 'Reseñas de clientes' : 'Customer reviews'}
          </h2>
          <a href={BUSINESS_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="action-pill svc-btn">
            <Star aria-hidden="true" />{lang === 'es' ? 'Ver reseñas en Google' : 'See reviews on Google'}
          </a>
        </div>
      </div>
    </section>
  );
}
