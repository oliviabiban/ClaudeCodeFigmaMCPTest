import type { ThemeEntry } from './themesData'

interface ThemeCardProps {
  theme: ThemeEntry
  selected?: boolean
  onSelect?: (id: string) => void
}

export default function ThemeCard({ theme, selected, onSelect }: ThemeCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(theme.id)}
      className={`flex w-full items-center gap-x-[14px] rounded-lg outline-2 outline-offset-[5px] text-left sm:outline-offset-[8px] ${
        selected ? 'outline-[#b38aff]' : 'outline-transparent'
      }`}
    >
      <div className="relative h-[60px] w-[60px] shrink-0 overflow-hidden rounded-lg bg-[#f500c4]">
        {theme.special ? (
          <img
            src="/themes/ai-auto-graphic.svg"
            alt=""
            className="absolute left-1/2 top-1/2 h-[14px] w-[14px] -translate-x-1/2 -translate-y-1/2"
          />
        ) : (
          <img src={theme.image} alt="" className="h-full w-full object-cover" />
        )}
      </div>
      <div className="min-w-0 flex flex-col justify-center text-[14px] font-medium leading-normal text-white">
        {theme.lines.map((line) => (
          <p key={line} className="m-0 break-words">
            {line}
          </p>
        ))}
      </div>
    </button>
  )
}
