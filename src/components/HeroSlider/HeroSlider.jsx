import { useEffect, useState } from 'react'

import arrowLeft from '../../assets/images/icon-angle-left.svg'
import arrowRight from '../../assets/images/icon-angle-right.svg'

import slides from '../../data/slides'
import ArrowIcon from '../ArrowIcon/ArrowIcon'
import { Link } from 'react-router-dom'

const wrap = (index, step) => (index + step + slides.length) % slides.length

const controlClass =
    'grid size-14 cursor-pointer place-items-center hover:bg-(--Grey-800) lg:size-20 ' +
    'focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white'

export default function HeroSlider() {
    const [index, setIndex] = useState(0)
    const slide = slides[index]

    const controls = [
        { label: 'Previous slide', icon: arrowLeft, step: -1 },
        { label: 'Next slide', icon: arrowRight, step: 1 },
    ]

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'ArrowRight') setIndex((i) => wrap(i, 1))
            if (e.key === 'ArrowLeft') setIndex((i) => wrap(i, -1))
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [])

    return (
        <section aria-roledescription="carousel" aria-label="Featured products" className="lg:grid lg:grid-cols-[7fr_5fr]">
            <div className="relative">
                <picture>
                    <source media="(min-width: 768px)" srcSet={slide.image.desktop} />
                    <img src={slide.image.mobile} alt={slide.alt} className="h-full w-full object-cover" />
                </picture>

                <div className="absolute right-0 bottom-0 flex bg-black lg:right-auto lg:left-full">
                    {controls.map(({ label, icon, step }) => (
                        <button key={label} type="button" className={controlClass} aria-label={label} onClick={() => setIndex((i) => wrap(i, step))} >
                            <img src={icon} alt="" className="w-2.5" />
                        </button>
                    ))}
                </div>
            </div>

            <div aria-live="polite" className="flex flex-col gap-4 px-8 pt-14 pb-16 lg:justify-center lg:px-[clamp(2rem,6vw,6.25rem)] lg:pt-0 lg:pb-12">
                <h1 className="text-4xl leading-[1.05] font-bold lg:text-5xl">{slide.title}</h1>
                <p className="text-base leading-[1.4] tracking-[-0.01em] text-(--Grey-500)">{slide.description}</p>
                <Link to="/shop" className="mt-4 inline-flex w-max items-center gap-5 text-[15px] font-semibold tracking-[0.85em] uppercase transition-colors duration-300 hover:text-(--Grey-500) focus-visible:outline-2 focus-visible:outline-offset-4">
                    <span>Shop now</span>
                    <ArrowIcon />
                </Link>
            </div>
        </section>
    )
}