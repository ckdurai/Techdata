import React, { useEffect, useRef, useState } from 'react'

export default function ResponsiveEventCarousel({ events = [], gap = 32, autoplay = false, autoplayInterval = 1000 }) {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(3)
  const autoplayRef = useRef(null)

  const total = events.length

  useEffect(() => {
    function updateVisible() {
      if (window.innerWidth < 640) {
        setVisible(1)
      } else {
        setVisible(3)
      }
    }
    updateVisible()
    window.addEventListener('resize', updateVisible)
    return () => window.removeEventListener('resize', updateVisible)
  }, [])

  function goTo(newIndex) {
    if (total === 0) return
    const normalized = ((newIndex % total) + total) % total
    setIndex(normalized)
  }

  function next() {
    goTo(index + 1)
  }
  function prev() {
    goTo(index - 1)
  }

  useEffect(() => {
    if (!autoplay || total <= visible) return
    autoplayRef.current = setInterval(() => {
      setIndex(i => ((i + 1) % total))
    }, autoplayInterval)
    return () => clearInterval(autoplayRef.current)
  }, [autoplay, autoplayInterval, total, visible])

  function handlePointerEnter() {
    if (autoplayRef.current) clearInterval(autoplayRef.current)
  }

  function handlePointerLeave() {
    if (autoplay) {
      autoplayRef.current = setInterval(() => {
        setIndex(i => ((i + 1) % total))
      }, autoplayInterval)
    }
  }

  function computeTranslate() {
    const cardWidth = `(100% - ${(visible - 1) * gap}px) / ${visible}`
    return `translateX(calc(-${index} * (${cardWidth} + ${gap}px)))`
  }

  return (
    <div className="w-full">
      <div className="relative">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: total === 0 ? 'none' : computeTranslate(),
              gap: `${gap}px`,
            }}
          >
            {events.length === 0 && (
              <div className="w-full flex items-center justify-center py-12 text-gray-400">No events</div>
            )}

            {events.map((ev, idx) => (
              <div
                key={ev.id ?? idx}
                className="flex-shrink-0 lg:py-10 py-10"
                style={{
                  flex: `0 0 calc((100% - ${(visible - 1) * gap}px) / ${visible})`
                }}
                onMouseEnter={handlePointerEnter} // Pause on card hover
                onMouseLeave={handlePointerLeave} // Resume after hover
              >
                <div className='rounded-tl-[85px] explore-advantage border border-gray-200 lg:w-[80%] m-auto'>
                  <img src={ev.image} alt={ev.title} className="w-full" />
                  <div className="p-5 bg-white">
                    <h3 className="text-lg font-semibold">{ev.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{ev.date}</p>
                    <p className="text-sm mt-3 text-gray-600 line-clamp-3">{ev.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {total > visible && (
          <>
            <button
              aria-label="Previous"
              onClick={prev}
              onMouseEnter={handlePointerEnter} // Pause when hovering button
              onMouseLeave={handlePointerLeave}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full border border-gray-200 shadow-xl  focus:outline-none cursor-pointer hover:bg-[#08BED5] hover:text-[#fff]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              aria-label="Next"
              onClick={next}
              onMouseEnter={handlePointerEnter} // Pause when hovering button
              onMouseLeave={handlePointerLeave}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full border border-gray-200 shadow-xl focus:outline-none cursor-pointer hover:bg-[#08BED5] hover:text-[#fff]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {total > visible && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {Array.from({ length: Math.ceil(total) }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              onMouseEnter={handlePointerEnter} // Pause when hovering dots
              onMouseLeave={handlePointerLeave}
              className={`w-2 h-2 rounded-full cursor-pointer ${i === index ? 'bg-[#08BED5]' : 'bg-gray-300'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
