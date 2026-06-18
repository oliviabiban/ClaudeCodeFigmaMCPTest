import { useState } from 'react'
import ThemeCard from './ThemeCard'
import { categories, themes } from './themesData'

export default function ThemesSelection() {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [selectedTheme, setSelectedTheme] = useState(themes[0].id)
  const [query, setQuery] = useState('')

  const trimmedQuery = query.trim().toLowerCase()
  const visibleThemes = themes.filter((theme) => {
    if (theme.special) return activeCategory === 'All' && trimmedQuery === ''
    if (activeCategory !== 'All' && theme.category !== activeCategory) return false
    if (trimmedQuery === '') return true
    return theme.lines.join(' ').toLowerCase().includes(trimmedQuery)
  })

  return (
    <div className="mx-auto flex w-[710px] max-w-full flex-col rounded-[20px] bg-black font-['Inter',sans-serif]">
      <div className="relative flex items-center px-[22px] pt-[20px]">
        <button type="button" aria-label="Menu">
          <img src="/themes/themes-icon.svg" alt="" className="h-6 w-6" />
        </button>
        <h1 className="absolute left-1/2 -translate-x-1/2 font-['Karla',sans-serif] text-[24px] font-extrabold text-white">
          Themes
        </h1>
        <div className="ml-auto flex items-center gap-x-[18px]">
          <button type="button" className="text-[14px] font-medium text-[#b38aff]">
            Cancel
          </button>
          <button
            type="button"
            className="rounded-lg bg-white px-[15px] py-[8px] text-[14px] font-medium text-[#161d26]"
          >
            Done
          </button>
        </div>
      </div>

      <div className="px-[22px] pt-[20px]">
        <div className="relative flex h-[47px] items-center rounded-lg bg-[#454a4f] px-[19px]">
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by keyword"
            className="w-full bg-transparent pr-[20px] text-[14px] font-medium text-white placeholder-[#d8d8d8] outline-none"
          />
          <img
            src="/themes/search-icon.svg"
            alt=""
            className="absolute right-[19px] h-[15px] w-[15px]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[10px] px-[25px] pt-[24px] pb-[15px]">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`relative shrink-0 whitespace-nowrap pb-[8px] text-[15px] ${
              category === activeCategory ? 'font-bold text-white' : 'font-medium text-white'
            }`}
          >
            {category}
            {category === activeCategory && (
              <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#b38aff]" />
            )}
          </button>
        ))}
      </div>

      <div className="themes-scroll h-[640px] overflow-y-auto px-[16px] pb-[25px] sm:px-[25px]">
        {visibleThemes.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-[20px] gap-y-[20px] pt-[10px] sm:grid-cols-3 sm:gap-x-[50px] sm:gap-y-[30px]">
            {visibleThemes.map((theme) => (
              <ThemeCard
                key={theme.id}
                theme={theme}
                selected={theme.id === selectedTheme}
                onSelect={setSelectedTheme}
              />
            ))}
          </div>
        ) : (
          <p className="pt-[10px] text-[14px] font-medium text-[#d8d8d8]">
            No themes match your search.
          </p>
        )}
      </div>
    </div>
  )
}
