type Props = {
  label: string
  value: number
  text: string
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}

export default function Slider({ label, value, text, min, max, step, onChange }: Props) {
  return (
    <label className="slider">
      <span>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={text}
        onChange={e => onChange(+e.target.value)}
      />
      <output>{text}</output>
    </label>
  )
}
