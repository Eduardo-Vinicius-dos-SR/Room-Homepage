import { useEffect, useState } from 'react'

import arrowLeft from '../../assets/images/icon-angle-left.svg'
import arrowRight from '../../assets/images/icon-angle-right.svg'

import slides from '../../data/slides'
import ArrowLink from '../ArrowLink/ArrowLink'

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

    useEffect(() => {
        const isDesktop = window.matchMedia('(min-width: 768px)').matches
        slides.forEach(({ image }) => {
            new Image().src = isDesktop ? image.desktop : image.mobile
        })
    }, [])

    return (
        <section aria-roledescription="carousel" aria-label="Featured products" className="lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="relative aspect-[375/360] md:aspect-[840/534] lg:self-stretch">
                <picture key={slide.id} className="block h-full animate-fade-in motion-reduce:animate-none">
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

            <div aria-live="polite" className="flex flex-col gap-1 px-8 pt-14 pb-16 lg:justify-center lg:px-[clamp(2rem,7vw,6.25rem)] lg:pt-5 lg:pb-28">
                <div key={slide.id} className="flex flex-col gap-5 animate-fade-in motion-reduce:animate-none">
                    <h1 className="text-4xl leading-none font-semibold lg:text-[clamp(2rem,3.05vw,2.75rem)]">{slide.title}</h1>
                    <p className="text-base leading-[1.4] tracking-[-0.015em] lg:text-[clamp(0.875rem,1.11vw,1rem)] text-(--Grey-500)">{slide.description}</p>
                </div>
                <ArrowLink to="/shop">Shop now</ArrowLink>
            </div>
        </section>
    )
}