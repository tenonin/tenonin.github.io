type Props<T extends string> = {
  label: string
  value: T
  options: { id: T; name: string }[]
  onChange: (id: T) => void
}

/** Grupo de botões em que só um fica ativo. */
export default function Choice<T extends string>({ label, value, options, onChange }: Props<T>) {
  return (
    <div className="choice" role="group" aria-label={label}>
      {options.map(o => (
        <button key={o.id} aria-pressed={o.id === value} onClick={() => onChange(o.id)}>
          {o.name}
        </button>
      ))}
    </div>
  )
}
