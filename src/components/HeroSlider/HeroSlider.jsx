import { useEffect, useState } from 'react'

import arrowLeft from '../../assets/images/icon-angle-left.svg'
import arrowRight from '../../assets/images/icon-angle-right.svg'
import arrow from '../../assets/images/icon-arrow.svg'

import slides from '../../data/slides'
import ArrowIcon from '../ArrowIcon/ArrowIcon'

export default function HeroSlider() {
    const [index, setIndex] = useState(0)
    const slide = slides[index]

    const next = () => setIndex((i) => (i + 1) % slides.length)
    const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % slides.length)
            if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + slides.length) % slides.length)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [])

    return (
        <section aria-roledescription="carousel" aria-label="Featured products">
            <div className="relative">
                <picture>
                    <source media="(min-width: 768px)" srcSet={slide.image.desktop} />
                    <img src={slide.image.mobile} alt={slide.alt} className="w-full" />
                </picture>
                <div className="absolute bottom-0 right-0 flex bg-black">
                    <button type="button" className="slider-button" onClick={prev} aria-label="Previous slide">
                        <img src={arrowLeft} alt="" className="w-2.5" />
                    </button>
                    <button type="button" className="slider-button" onClick={next} aria-label="Next slide">
                        <img src={arrowRight} alt="" className="w-2.5" />
                    </button>
                </div>
            </div>

            <div aria-live="polite" className="flex flex-col p-7 pt-14 gap-3">
                <h1 className="text-4xl font-bold">{slide.title}</h1>
                <p className="text-(--Grey-500) text-base leading-[1.4]">{slide.description}</p>
                <a href="#shop" className="w-max inline-flex items-center hover:text-(--Grey-500) transition-colors duration-300 mt-6 mb-10 font-semibold text-[15px] uppercase tracking-[0.85em] gap-5 focus-visible:outline-2 focus-visible:outline-offset-4">
                    <span>Shop now</span>
                    <ArrowIcon />
                </a>
            </div>
        </section>
    )
}