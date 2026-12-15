import { FormEvent, useState } from 'react';
import { Instagram } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { DualButton } from '../components/DualButton';
import { CtaBanner } from '../components/CtaBanner';
import { Footer } from '../components/Footer';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('Nuevo Proyecto de Arquitectura');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <main>
      <section className="contacts-split">
        <div className="contacts-left">
          <p className="u-eyebrow" style={{ marginBottom: '0.75rem' }}>
            Contacto
          </p>
          <h1 className="u-h1">Da el primer paso hacia tu próximo proyecto de arquitectura</h1>

          <div className="contacts-quote-block">
            <img
              src={siteConfig.teamPhoto.src}
              width={siteConfig.teamPhoto.width}
              height={siteConfig.teamPhoto.height}
              alt="Equipo Estudio Silva Arquitectos"
              className="contacts-quote-thumb"
            />
            <div>
              <p className="contacts-quote-text">{siteConfig.quote.text}</p>
              <p className="contacts-quote-author">{siteConfig.quote.author}</p>
            </div>
          </div>

          <div className="contacts-info-grid">
            <div>
              <p className="contacts-info-label">Datos directos</p>
              <div className="contacts-info-list">
                <a href={`mailto:${siteConfig.contact.email}`} className="u-underline-link">
                  <span>{siteConfig.contact.email}</span>
                  <span className="u-underline-bar" />
                </a>
                <a href={siteConfig.contact.phoneHref} className="u-underline-link">
                  <span>{siteConfig.contact.phoneDisplay}</span>
                  <span className="u-underline-bar" />
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-underline-link"
                >
                  <span>WhatsApp · {siteConfig.contact.whatsappDisplay}</span>
                  <span className="u-underline-bar" />
                </a>
                <p style={{ color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
                  {siteConfig.contact.address}
                </p>
              </div>
            </div>

            <div>
              <p className="contacts-info-label">Redes</p>
              <div className="socials-row">
                <a
                  href={siteConfig.contact.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-square-btn"
                  aria-label="Instagram"
                >
                  <Instagram size={18} strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </div>

          <div id="agendar" className="contacts-schedule-box">
            <p className="u-body-lg">
              ¿Prefieres coordinar una reunión presencial o por videollamada con nuestros socios?
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <DualButton
                label="Habla con nosotros"
                href={siteConfig.contact.whatsappHref}
                variant="dark"
                iconArrow
              />
              <DualButton
                label="Llamar al estudio"
                href={siteConfig.contact.phoneHref}
                variant="outline-dark"
              />
            </div>
          </div>

          <form id="formulario" className="contacts-form" onSubmit={handleSubmit}>
            <div className="u-field">
              <label htmlFor="contact-name" className="u-field__label">
                Nombre *
              </label>
              <input
                id="contact-name"
                type="text"
                className="u-input"
                placeholder="Tu nombre completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="u-field">
              <label htmlFor="contact-email" className="u-field__label">
                Correo electrónico *
              </label>
              <input
                id="contact-email"
                type="email"
                className="u-input"
                placeholder="nombre@empresa.cl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="u-field">
              <label htmlFor="contact-company" className="u-field__label">
                Empresa / Inmobiliaria
              </label>
              <input
                id="contact-company"
                type="text"
                className="u-input"
                placeholder="Nombre de la empresa"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="u-field">
              <label htmlFor="contact-subject" className="u-field__label">
                Tipo de consulta
              </label>
              <select
                id="contact-subject"
                className="u-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="Nuevo Proyecto de Arquitectura">
                  Nuevo Proyecto de Arquitectura
                </option>
                <option value="Habilitación Interior / Corporativa">
                  Habilitación Interior / Corporativa
                </option>
                <option value="Estudio de Cabida / Asesoría">
                  Estudio de Cabida / Asesoría
                </option>
                <option value="Consulta General">Consulta General</option>
              </select>
            </div>

            <div className="u-field">
              <label htmlFor="contact-message" className="u-field__label">
                Mensaje *
              </label>
              <textarea
                id="contact-message"
                className="u-input"
                rows={4}
                placeholder="Cuéntanos ubicación, superficie estimada y alcance del proyecto..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            {submitted ? (
              <div className="form-success-banner" role="status">
                <strong>Consulta registrada.</strong> Gracias, {name}. Nuestro equipo revisará tu
                solicitud sobre <em>{subject}</em> y te responderá a {email}. (Modo demostrativo
                local; al conectar tu correo o backend se enviará automáticamente).
              </div>
            ) : (
              <div>
                <DualButton label="Enviar consulta" type="submit" variant="dark" />
              </div>
            )}
          </form>
        </div>

        <div className="contacts-right-stack">
          {siteConfig.contactGalleryImages.map((imgSrc, idx) => (
            <img
              key={imgSrc}
              src={imgSrc}
              alt={`Obra de Estudio Silva Arquitectos ${idx + 1}`}
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      </section>

      <CtaBanner />
      <Footer />
    </main>
  );
}
