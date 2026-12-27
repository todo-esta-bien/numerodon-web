interface IMeaning {
  text?: string
  className?: string
}

// The text for a number, or an empty slot while nobody has written it
const Meaning = ({ text, className = '' }: IMeaning) =>
  text ? (
    <p className={className}>{text}</p>
  ) : (
    <p
      className={`rounded-lg border border-dashed border-brand-pythagorean/60 px-3 py-2 text-brand-muted ${className}`}
    >
      Significado por escribir
    </p>
  )

export default Meaning
