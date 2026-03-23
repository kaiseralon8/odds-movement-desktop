type Props = {
  label: string
  color: string
}

export function LegendItem({ label, color }: Props) {
  return (
    <div className="legendItem">
      <span className="legendDot" style={{ background: color }} aria-hidden />
      <span>{label}</span>
    </div>
  )
}
