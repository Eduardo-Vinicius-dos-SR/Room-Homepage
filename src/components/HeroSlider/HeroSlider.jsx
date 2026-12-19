import { useEffect, useState } from 'react'

import arrowLeft from '../../assets/images/icon-angle-left.svg'
import arrowRight from '../../assets/images/icon-angle-right.svg'
import arrow from '../../assets/images/icon-arrow.svg'

import slides from '../../data/slides'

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

            <div aria-live="polite">
                <h2 className="text-3xl font-semibold">{slide.title}</h2>
                <p className="text-gray-600">{slide.description}</p>
                <a href="#shop" className="inline-flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                    <span>Shop now</span>
                    <img src={arrow} alt="" />
                </a>
            </div>
        </section>
    )
}