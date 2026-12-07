import { siteConfig } from '../data/siteConfig';
import { DualButton } from './DualButton';

interface CtaBannerProps {
  title?: string;
}

export function CtaBanner({ title = 'Hablemos sobre tu próximo proyecto' }: CtaBannerProps) {
  return (
    <section className="section-cta">
      <img
        src={siteConfig.ctaBannerImage}
        alt="Proyecto de arquitectura Estudio Silva"
        className="section-cta__bg"
        loading="lazy"
      />
      <div className="section-cta__scrim" aria-hidden="true" />
      <div className="container-wide section-cta__inner">
        <div className="section-cta__content">
          <h2 className="u-h2">{title}</h2>
          <div className="section-cta__buttons">
            <DualButton
              label="Habla con nosotros"
              href={siteConfig.contact.whatsappHref}
              variant="light"
              iconArrow
            />
            <DualButton label="Conversar proyecto" to="/contacto#formulario" variant="glass" />
          </div>
        </div>
      </div>
    </section>
  );
}
