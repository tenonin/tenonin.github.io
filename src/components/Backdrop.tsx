import { useScrollLevel } from './useScrollLevel'

/** O mesmo quadro em cinco resoluções, de 1/32 ao original. */
const versions = ['skyrim-32', 'skyrim-16', 'skyrim-8', 'skyrim-4', 'skyrim']

/** Fundo da tela inteira, que ganha nitidez conforme a página desce. */
export default function Backdrop() {
  const level = useScrollLevel(versions.length)
  return (
    <div className="backdrop" aria-hidden="true" data-level={level}>
      {versions.map((name, i) => (
        <img
          key={name}
          className={i <= level ? 'on' : undefined}
          src={`/figures/${name}.webp`}
          alt=""
          width={1360}
          height={765}
        />
      ))}
    </div>
  )
}
