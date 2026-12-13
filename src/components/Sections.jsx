import { frameSrc } from '../hooks/useFrames'

const Section = ({ id, eyebrow, title, children, media, reverse }) => (
  <section id={id} className="scroll-mt-24 border-t border-white/10">
    <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
      <div className={reverse ? 'lg:order-2' : ''}>
        <p className="text-[11px] uppercase tracking-[0.32em] text-silver/75">{eyebrow}</p>
        <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[0.95] text-white">
          {title}
        </h2>
        <div className="mt-6 max-w-[58ch] space-y-4 text-base leading-relaxed text-white/62 sm:text-[17px]">
          {children}
        </div>
      </div>
      <div className={reverse ? 'lg:order-1' : ''}>{media}</div>
    </div>
  </section>
)

const Specs = ({ items }) => (
  <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
    {items.map(([k, v]) => (
      <div key={k} className="bg-[var(--frame-bg)] px-4 py-4 sm:px-5">
        <dt className="text-[11px] uppercase tracking-[0.18em] text-steel">{k}</dt>
        <dd className="mt-1 text-sm text-white/85">{v}</dd>
      </div>
    ))}
  </dl>
)

const Frame = ({ index, alt }) => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/20">
    <img
      src={frameSrc(index)}
      alt={alt}
      className="aspect-video w-full object-contain"
      draggable={false}
    />
  </div>
)

export function SavoirFaire() {
  return (
    <Section
      id="savoir-faire"
      eyebrow="Atelier"
      title="Notre savoir-faire"
      media={<Frame index={0} alt="Montre Hanne HN assemblée, vue de trois quarts" />}
    >
      <p>
        Le boîtier est en acier, le cadran reste sombre pour que les index
        se lisent tout de suite. Le bracelet suit le poignet sans ajouter de masse.
      </p>
      <p>
        Chaque surface est contrôlée avant l'assemblage. Rien n'est là pour
        décorer : la forme sert la lecture de l'heure.
      </p>
    </Section>
  )
}

export function Mecanisme() {
  return (
    <Section
      id="mecanisme"
      eyebrow="Intérieur"
      title="Le mécanisme"
      reverse
      media={
        <>
          <Frame index={19} alt="Vue éclatée du chronographe, du verre jusqu'au fond de boîte" />
          <Specs
            items={[
              ['Fonction', 'Chronographe'],
              ['Boîtier', 'Acier'],
              ['Cadran', 'Noir, index appliqués'],
              ['Bracelet', 'Souple, ajusté'],
            ]}
          />
        </>
      }
    >
      <p>
        La vue éclatée ouvre le boîtier couche après couche : verre, cadran,
        carrure, module et fond. Chaque élément a une fonction et une place.
      </p>
      <p>
        Ce que le boîtier protège n'est pas caché par hasard. Il est conçu
        pour tenir la précision, du premier composant jusqu'à l'aiguille.
      </p>
    </Section>
  )
}

const points = [
  ['Cadran', 'Sobre, contrasté, lisible au premier regard. Les sous-cadrans restent à leur échelle.'],
  ['Boîtier', 'Acier tenu, entre brossé et poli. La lumière accroche les arêtes, pas tout le volume.'],
  ['Bracelet', 'Souple, proche du poignet. Il laisse le boîtier rester la pièce principale.'],
]

export function DesignElegance() {
  return (
    <section id="design" className="scroll-mt-24 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <p className="text-[11px] uppercase tracking-[0.32em] text-silver/75">Allure</p>
        <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[0.95] text-white">
          Design & élégance
        </h2>
        <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-white/62 sm:text-[17px]">
          Le noir est une matière : profond sur le boîtier, nuancé sur le cadran,
          repris en clair sur les aiguilles et les index.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {points.map(([title, text]) => (
            <li key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <h3 className="font-display text-2xl text-white">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CallToAction() {
  return (
    <section id="collection" className="scroll-mt-24 border-t border-white/10">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:py-28">
        <div>
          <p className="text-[11px] uppercase tracking-[0.32em] text-silver/75">Collection</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[0.95] text-white">
            Le temps, au plus juste.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-white/62">
            Une pièce. Une lecture claire. Une présence qui ne cherche pas à en faire plus.
          </p>
          <a
            href="#top"
            className="mt-8 inline-flex min-h-11 items-center rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-silver"
          >
            Revoir la montre
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <img
            src={frameSrc(39)}
            alt="Chronographe Hanne HN entièrement décomposé"
            className="aspect-video w-full object-contain"
            draggable={false}
          />
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl text-white">Hanne</p>
          <p className="mt-2 text-sm text-steel">Chronographe. Marque fictive.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/65">
          <li><a className="hover:text-white" href="#savoir-faire">Savoir-faire</a></li>
          <li><a className="hover:text-white" href="#mecanisme">Mécanisme</a></li>
          <li><a className="hover:text-white" href="#design">Design</a></li>
          <li><a className="hover:text-white" href="#top">Haut de page</a></li>
        </ul>
        <p className="text-sm text-steel">© {new Date().getFullYear()} Hanne HN</p>
      </div>
    </footer>
  )
}
