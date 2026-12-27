/** O mesmo quadro em quatro resoluções, da mais grossa ao original. */
const versions = ['skyrim-32', 'skyrim-16', 'skyrim-8', 'skyrim']

/** Fundo da página. `level` vai de 0 (1/32 da resolução) a 3 (original); no celular aparecem faixas das quatro. */
export default function Backdrop({ level }: { level: number }) {
  return (
    <div className="backdrop" aria-hidden="true">
      {versions.map((name, i) => (
        <img
          key={name}
          className={i === level ? 'on' : undefined}
          src={`/figures/${name}.webp`}
          alt=""
          width={1360}
          height={765}
        />
      ))}
    </div>
  )
}
