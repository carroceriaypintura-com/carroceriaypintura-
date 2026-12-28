import { useState, useId, useEffect, useRef } from 'react';
import { Wrench, MessageCircle, Check, RotateCcw, ArrowLeft, ArrowRight, Car, ShieldCheck } from 'lucide-react';
import './QuoteEstimator.css';
import { validateQuoteContact } from '../lib/quoteValidation';
import { Language } from '../types';
import { BUSINESS_INFO } from '../data/content';
import { trackLead } from '../lib/analytics';

interface QuoteEstimatorProps {
  lang: Language;
}

export const COMMON_SERVICES = [
  { id: 'facia', nameEs: 'Fascia / Defensa', nameEn: 'Bumper Repair & Paint', minMxn: 1800, maxMxn: 2600, badge: 'Popular' },
  { id: 'salpicadera', nameEs: 'Salpicadera / Puerta', nameEn: 'Fender / Door Repair', minMxn: 1700, maxMxn: 2400 },
  { id: 'cofre', nameEs: 'Cofre / Cajuela', nameEn: 'Hood / Trunk Panel', minMxn: 2200, maxMxn: 3200 },
  { id: 'pulido', nameEs: 'Pulido Espejo Genesis', nameEn: 'Mirror Polish Detailing', minMxn: 1500, maxMxn: 2800, badge: 'Genesis' },
  { id: 'ceramico', nameEs: 'Recubrimiento Cerámico 9H', nameEn: '9H Ceramic Coating', minMxn: 3500, maxMxn: 5500 },
  { id: 'faros', nameEs: 'Restauración de Faros (Par)', nameEn: 'Headlight Restoration', minMxn: 700, maxMxn: 1000 },
  { id: 'general', nameEs: 'Pintura General', nameEn: 'Complete Repaint', minMxn: 16000, maxMxn: 26000 },
  { id: 'chasis', nameEs: 'Hojalatería de Colisión', nameEn: 'Collision Bodywork', minMxn: 3000, maxMxn: 6500 },
];

interface SentQuote {
  whatsappUrl: string;
}

export default function QuoteEstimator({ lang }: QuoteEstimatorProps) {
  const photoInputId = useId();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const es = lang === 'es';
  const goToStep = (next: 1 | 2 | 3) => {
    setStep(next);
    requestAnimationFrame(() => stepHeading.current?.focus());
  };
  const [selectedService, setSelectedService] = useState<string>('facia');
  const [vehicleModel, setVehicleModel] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [damageNotes, setDamageNotes] = useState('');
  const [errors, setErrors] = useState<{ vehicle?: string; phone?: string }>({});
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [sent, setSent] = useState<SentQuote | null>(null);
  const services = COMMON_SERVICES;
  const activeService = services.find((s) => s.id === selectedService) || services[0];
  const usdMin = Math.round(activeService.minMxn / 18.5);
  const usdMax = Math.round(activeService.maxMxn / 18.5);

  const handleSendWhatsApp = () => {
    if (sent) return;
    setPopupBlocked(false);

    const nextErrors = validateQuoteContact(vehicleModel, clientPhone, lang);
    const vehicle = vehicleModel.trim();
    setErrors((prev) => ({ ...prev, ...nextErrors }));
    if (nextErrors.vehicle || nextErrors.phone) return;

    const text =
`*SOLICITUD DE VALORACIÓN - CARROCERÍA Y PINTURA NOGALES*
---------------------------------------
*Cliente:* ${clientName.trim() || 'Cliente web'}
*Teléfono:* ${clientPhone.trim()}
*Servicio solicitado:* ${activeService.nameEs}
*Vehículo:* ${vehicle}
*Estimado orientativo:* $${activeService.minMxn.toLocaleString()} - $${activeService.maxMxn.toLocaleString()} MXN (Aprox. $${usdMin} - $${usdMax} USD)
Precio final sujeto a revisión física del vehículo.
*Detalles:* ${damageNotes.trim() || 'Sin notas'}
---------------------------------------
_Hola, envío mis datos para una valoración personalizada de mi auto en José Zazueta #16, Los Encinos._`;

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    const opened = window.open(url, '_blank');
    if (!opened) setPopupBlocked(true);
    trackLead(activeService.id, activeService.minMxn);
    setSent({ whatsappUrl: url });
  };

  const resetForm = () => {
    setVehicleModel('');
    setClientName('');
    setClientPhone('');
    setDamageNotes('');
    setErrors({});
    setPopupBlocked(false);
    setSent(null);
    goToStep(1);
  };

  const reviewDetails = () => {
    const nextErrors = validateQuoteContact(vehicleModel, clientPhone, lang);
    setErrors((prev) => ({ ...prev, vehicle: nextErrors.vehicle, phone: nextErrors.phone }));
    if (nextErrors.vehicle || nextErrors.phone) {
      requestAnimationFrame(() => document.getElementById(`${photoInputId}-${nextErrors.vehicle ? 'vehicle' : 'phone'}`)?.focus());
      return;
    }
    goToStep(3);
  };
  const titles = es
    ? ['¿Qué necesita tu auto?', 'Cuéntanos los detalles.', 'Tu auto, en buenas manos.']
    : ['What does your car need?', 'Tell us the details.', 'Your car is in good hands.'];
  const steps = es ? ['Servicio', 'Tu vehículo', 'Tu estimado'] : ['Service', 'Your vehicle', 'Your estimate'];

  return (
    <section id="cotizador" className="quote-estimator" aria-labelledby={`${photoInputId}-title`}>
      <div className="quote-layout">
        <div className="quote-intro">
          <span className="quote-eyebrow">{es ? 'CARROCERÍA Y PINTURA NOGALES' : 'NOGALES AUTO BODY & PAINT'}</span>
          <h2 id={`${photoInputId}-title`}>{es ? 'Un cotizador con carácter.' : 'An estimate with character.'}</h2>
          <p>{es ? 'Dale a tu auto el cuidado que merece. Elige tu servicio y recibe un estimado sin compromiso.' : 'Give your car the care it deserves. Choose a service and get a no-obligation estimate.'}</p>
          <div className="quote-intro-note"><ShieldCheck aria-hidden="true" /><span>{es ? 'Tu próximo gran cambio empieza aquí.' : 'Your next great transformation starts here.'}</span></div>
        </div>
        <div className="quote-device">
          <header className="quote-topbar">
            <button type="button" className="quote-round" disabled={step === 1} onClick={() => goToStep(step === 3 ? 2 : 1)} aria-label={es ? 'Paso anterior' : 'Previous step'}><ArrowLeft aria-hidden="true" /></button>
            <div><span>{es ? 'CARROCERÍA Y PINTURA' : 'AUTO BODY & PAINT'}</span><strong>{es ? 'Tu cotización' : 'Your estimate'}</strong></div>
            <span className="quote-count">0{step}</span>
          </header>
          <ol className="quote-progress" aria-label={es ? 'Progreso de cotización' : 'Estimate progress'}>
            {steps.map((label, i) => <li key={label} aria-current={step === i + 1 ? 'step' : undefined} className={i < step ? 'is-active' : ''}><span className="sr-only">{i + 1}. {label}</span></li>)}
          </ol>
          <h3 ref={stepHeading} tabIndex={-1} className="quote-step-title">{titles[step - 1]}</h3>
          <p className="quote-step-description">{step === 1 ? (es ? 'Elige el servicio que quieres cotizar.' : 'Choose the service you want to estimate.') : step === 2 ? (es ? 'Todo listo para revisar tu caso.' : 'Let’s get ready to review your case.') : (es ? activeService.nameEs : activeService.nameEn)}</p>
          {sent && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 sm:p-5 space-y-3" role="status">
              <div className="flex items-start gap-3">
                <span className="shrink-0 w-9 h-9 rounded-full bg-emerald-500 text-black flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    {lang === 'es' ? 'Falta un paso: envía el mensaje' : 'One more step: send the message'}
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 mt-1 leading-relaxed">
                    {lang === 'es'
                      ? 'Se abrió WhatsApp con tus datos. Toca enviar y, si quieres, adjunta fotos del daño en el chat.'
                      : 'WhatsApp opened with your details. Tap send and, if you like, attach photos of the damage in the chat.'}
                  </p>
                </div>
              </div>
              {popupBlocked && (
                <a
                  href={sent.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-pill action-green w-full"
                >
                  <MessageCircle className="w-4 h-4 fill-neutral-950" />
                  <span>{lang === 'es' ? 'Abrir WhatsApp con mis datos' : 'Open WhatsApp with my details'}</span>
                </a>
              )}
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {lang === 'es' ? 'Hacer otra cotización' : 'Start another quote'}
              </button>
            </div>
          )}


          <form onSubmit={(event) => { event.preventDefault(); if (step === 1) goToStep(2); else if (step === 2) reviewDetails(); else void handleSendWhatsApp(); }} noValidate>
            {step === 1 && <fieldset className="quote-services"><legend className="sr-only">{es ? 'Selecciona un servicio' : 'Choose a service'}</legend>
              {services.map((service) => <button key={service.id} type="button" className={`quote-service ${selectedService === service.id ? 'is-selected' : ''}`} aria-pressed={selectedService === service.id} onClick={() => setSelectedService(service.id)}>
                <Wrench aria-hidden="true" />
                {selectedService === service.id && <Check aria-hidden="true" className="quote-service-check" />}
                <span>{es ? service.nameEs : service.nameEn}</span>
              </button>)}
            </fieldset>}
            {step === 2 && <div className="quote-fields">
              <div><label htmlFor={`${photoInputId}-vehicle`}>{es ? 'Vehículo · marca, modelo y año *' : 'Vehicle · make, model and year *'}</label>
                <div className="quote-vehicle-input"><Car aria-hidden="true" /><input id={`${photoInputId}-vehicle`} value={vehicleModel} maxLength={50} required placeholder={es ? 'Ej. Honda Civic 2020' : 'e.g. Honda Civic 2020'} aria-invalid={Boolean(errors.vehicle)} aria-describedby={errors.vehicle ? `${photoInputId}-vehicle-error` : undefined} onChange={(e) => { setVehicleModel(e.target.value); setErrors((prev) => ({ ...prev, vehicle: undefined })); }} /></div>
                {errors.vehicle && <p id={`${photoInputId}-vehicle-error`} className="quote-error" role="alert">{errors.vehicle}</p>}
              </div>
              <div><label htmlFor={`${photoInputId}-name`}>{es ? 'Tu nombre' : 'Your name'}</label><input id={`${photoInputId}-name`} autoComplete="name" value={clientName} placeholder={es ? '¿Cómo te llamas?' : 'What’s your name?'} onChange={(e) => setClientName(e.target.value)} /></div>
              <div><label htmlFor={`${photoInputId}-phone`}>{es ? 'Teléfono o WhatsApp *' : 'Phone or WhatsApp *'}</label><input id={`${photoInputId}-phone`} type="tel" autoComplete="tel" required value={clientPhone} placeholder={es ? 'Tu número de contacto' : 'Your contact number'} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? `${photoInputId}-phone-error` : undefined} onChange={(e) => { setClientPhone(e.target.value); setErrors((prev) => ({ ...prev, phone: undefined })); }} />
                {errors.phone && <p id={`${photoInputId}-phone-error`} className="quote-error" role="alert">{errors.phone}</p>}
              </div>
              <p className="quote-required-note">{es ? 'Las fotos del daño puedes mandarlas en el chat de WhatsApp.' : 'You can send photos of the damage in the WhatsApp chat.'}</p>
              <p className="quote-required-note">{es ? '* Datos necesarios para tu cotización.' : '* Required for your estimate.'}</p>
            </div>}
            {step === 3 && <div className="quote-review">
              <div className="quote-dial"><div><span>{es ? 'RANGO ESTIMADO' : 'ESTIMATED RANGE'}</span><strong>${activeService.minMxn.toLocaleString()}</strong><b>{es ? 'a' : 'to'} ${activeService.maxMxn.toLocaleString()} MXN</b><small>{es ? 'Precio orientativo' : 'Indicative price'}</small></div></div>
              <p className="quote-usd">{es ? 'Aprox.' : 'Approx.'} ${usdMin} – ${usdMax} USD</p>
              <div className="quote-assurances"><p><Check aria-hidden="true" />{es ? 'Presupuesto sin compromiso' : 'No-obligation estimate'}</p><p><ShieldCheck aria-hidden="true" />{es ? 'Garantía por escrito' : 'Written warranty'}</p></div>
              <p className="quote-disclaimer">{es ? 'Precio final sujeto a revisión física del vehículo.' : 'Final price subject to physical inspection of the vehicle.'}</p>
              <div className="quote-review-details"><Car aria-hidden="true" /><span>{vehicleModel}<small>{clientPhone}</small></span><button type="button" onClick={() => goToStep(2)}>{es ? 'Editar' : 'Edit'}</button></div>
            </div>}
            <footer className="quote-step-footer">
              <p>0{step} / {steps[step - 1]}</p>
              <button type="submit" className="quote-primary" disabled={step === 3 && Boolean(sent)}>
                <span>{step === 1 ? (es ? 'Continuar' : 'Continue') : step === 2 ? (es ? 'Ver mi estimado' : 'See my estimate') : sent ? (es ? 'WhatsApp abierto' : 'WhatsApp opened') : (es ? 'Enviar por WhatsApp' : 'Send via WhatsApp')}</span>{step === 3 ? <MessageCircle aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
              </button>
            </footer>
          </form>
        </div>
      </div>
    </section>
  );
}
