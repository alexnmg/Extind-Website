import { useEffect } from 'react'
import { Link } from '../lib/LocaleLink'
import SectionHeader from '../components/SectionHeader'
import { infoIcons } from '../components/InfoIcons'
import { useLang } from '../lib/i18n'
import { partners } from '../data/partners'

const T = {
  en: {
    docTitle: 'Partners — Extind',
    eyebrow: 'Partners',
    title: 'We extend the network, with partners we trust',
    description:
      'EXTIND is more than offices and workspaces: it’s the right people around your business. That’s why we work with Iași companies we trust and gladly recommend to our members and clients, for everything it takes to keep a business running well.',
    openLabel: 'Become a partner',
    openTitle: 'Your place is here',
    openCta: 'Get in touch →',
    visit: (site) => `Visit ${site} ↗`,
    newTab: '(opens in a new tab)',
    calloutLabel: 'Become a partner',
    calloutText:
      'Run an Iași business that would fit the EXTIND community? Let’s talk about a partnership.',
    calloutCta: 'Get in touch',
  },
  ro: {
    docTitle: 'Parteneri — Extind',
    eyebrow: 'Parteneri',
    title: 'Extindem rețeaua, alături de parteneri de încredere',
    description:
      'EXTIND înseamnă mai mult decât birouri și spații de lucru: înseamnă oamenii potriviți în jurul afacerii tale. De aceea colaborăm cu firme din Iași în care avem încredere și pe care le recomandăm cu drag membrilor și clienților noștri, pentru tot ce ține de buna funcționare a unei afaceri.',
    openLabel: 'Devino partener',
    openTitle: 'Locul tău e aici',
    openCta: 'Scrie-ne →',
    visit: (site) => `Vizitează ${site} ↗`,
    newTab: '(se deschide într-un tab nou)',
    calloutLabel: 'Devino partener',
    calloutText:
      'Ai o firmă în Iași care s-ar potrivi comunității EXTIND? Hai să vorbim despre un parteneriat.',
    calloutCta: 'Scrie-ne',
  },
}

export default function Partners() {
  const { lang } = useLang()
  const t = T[lang]

  useEffect(() => {
    const prev = document.title
    document.title = t.docTitle
    return () => {
      document.title = prev
    }
  }, [t.docTitle])

  /* The strip's tiles jump to a profile below; smooth, and clear of the sticky navbar. */
  const goTo = (id) => (e) => {
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    const navH = document.querySelector('.navbar-container')?.offsetHeight ?? 0
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 16
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <>
      <section className="section partners-intro">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} description={t.description} as="h1" />
      </section>

      {partners.map((partner) => {
        const p = partner[lang]
        return (
          <section className="section partners-section" key={partner.id}>
            <article className="partner-profile" id={partner.id} data-reveal>
              <header className="partner-profile__head">
                <a
                  className="partner-profile__logo"
                  href={partner.url[lang]}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${t.visit(partner.site)} ${t.newTab}`}
                >
                  <img src={partner.logo} alt={p.logoAlt} {...partner.logoSize} loading="lazy" decoding="async" />
                </a>
                <div className="partner-profile__intro">
                  <p className="partner-profile__eyebrow">{p.eyebrow}</p>
                  <h2 className="partner-profile__name">{p.title}</h2>
                  <p className="partner-profile__lede">{p.intro}</p>
                </div>
                <a className="btn btn--primary partner-profile__visit" href={partner.url[lang]} target="_blank" rel="noopener">
                  {t.visit(partner.site)}
                  <span className="sr-only"> {t.newTab}</span>
                </a>
              </header>

              <div className="partner-profile__about">
                <div className="partner-profile__block">
                  <p className="partner-profile__eyebrow">{p.aboutEyebrow}</p>
                  <h3 className="partner-profile__heading">{p.headline}</h3>
                  <p className="partner-profile__text">{p.summary}</p>
                </div>
                <div className="partner-profile__block">
                  <p className="partner-profile__eyebrow">{p.whyEyebrow}</p>
                  <h3 className="partner-profile__heading">{p.whyTitle}</h3>
                  <p className="partner-profile__text">{p.whyDesc}</p>
                </div>
              </div>

              <ul className="partner-profile__facts">
                {p.facts.map((f) => {
                  const Icon = infoIcons[f.icon] ?? infoIcons.shield
                  return (
                    <li className="partner-fact" key={f.title}>
                      <span className="info-pill__icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <div className="partner-fact__body">
                        <h4 className="partner-fact__title">{f.title}</h4>
                        <p className="partner-fact__text">{f.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <div className="partner-profile__services">
                <div className="partner-profile__block">
                  <p className="partner-profile__eyebrow">{p.servicesEyebrow}</p>
                  <h3 className="partner-profile__heading">{p.servicesTitle}</h3>
                  <p className="partner-profile__text">{p.servicesDesc}</p>
                </div>
                <ul className="partner-profile__chips">
                  {p.services.map((s) => (
                    <li key={s.text}>{s.text}</li>
                  ))}
                </ul>
              </div>
            </article>
          </section>
        )
      })}

      {/* The strip of partner logos (each one jumps to its profile) plus the open "your place is
          here" tile: shown from the second partner on. With a single partner it only repeated the
          logo right below it (the owner, 06.12.2026). */}
      {partners.length >= 2 && (
        <section className="section partners-section">
          <ul className="partners-strip">
            {partners.map((partner, i) => (
              <li key={partner.id} data-reveal style={{ '--reveal-delay': `${i * 80}ms` }}>
                <a className="partners-strip__item" href={`#${partner.id}`} onClick={goTo(partner.id)}>
                  <img src={partner.logo} alt={partner[lang].logoAlt} {...partner.logoSize} decoding="async" />
                  <span className="partners-strip__label">{partner[lang].field}</span>
                </a>
              </li>
            ))}
            <li data-reveal style={{ '--reveal-delay': `${partners.length * 80}ms` }}>
              <Link className="partners-strip__item partners-strip__item--open" to="/contact" viewTransition>
                <span className="partners-strip__label partners-strip__label--accent">{t.openLabel}</span>
                <span className="partners-strip__title">{t.openTitle}</span>
                <span className="partners-strip__cta">{t.openCta}</span>
              </Link>
            </li>
          </ul>
        </section>
      )}

      <section className="section partners-section">
        <div className="callout" data-reveal>
          <span className="callout__label">{t.calloutLabel}</span>
          <p className="callout__text">{t.calloutText}</p>
          <Link className="btn btn--primary" to="/contact" viewTransition>
            {t.calloutCta}
          </Link>
        </div>
      </section>
    </>
  )
}
