import AppLink from 'src/components/AppLink/AppLink'

export type Section = {
  slug: string
  name: string
  // Used instead of the name when there is room for it
  longName?: string
}

interface ISectionTabs {
  label: string
  sections: Section[]
  current: string
  hrefFor: (section: string) => string
}

// The parts of one numerology
const SectionTabs = ({ label, sections, current, hrefFor }: ISectionTabs) => (
  <nav aria-label={label} className="grid auto-cols-fr grid-flow-col sm:flex sm:gap-2">
    {sections.map(({ slug, name, longName }) => (
      <AppLink
        key={slug}
        href={hrefFor(slug)}
        aria-current={slug === current ? 'page' : undefined}
        className={`flex min-h-[46px] items-center justify-center border-b-[3px] font-semibold sm:px-4 sm:text-lg ${
          slug === current ? 'border-brand-accent text-brand-accent' : 'border-transparent text-brand-muted'
        }`}
      >
        <span className={longName ? 'sm:hidden' : ''}>{name}</span>
        {longName && <span className="hidden sm:inline">{longName}</span>}
      </AppLink>
    ))}
  </nav>
)

export default SectionTabs
