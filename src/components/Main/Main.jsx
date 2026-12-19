import backgroundLight from '../../assets/images/image-about-light.jpg'
import backgroundDark from '../../assets/images/image-about-dark.jpg'

import HeroSlider from '../HeroSlider/HeroSlider'

const imageClass = 'h-full w-full object-cover'

export default function Main() {
    return (
        <main className="bg-(--White)">
            <HeroSlider />

            <section aria-labelledby="about-title" className="lg:grid lg:grid-cols-[21fr_29fr_22fr]">
                <img
                    src={backgroundDark}
                    alt="Dark room with two armchairs and a round table holding a bowl"
                    className={imageClass}
                />

                <div className="flex flex-col gap-4 px-8 py-12 lg:justify-center lg:px-12 lg:py-0">
                    <h2 id="about-title" className="text-[14px] font-bold tracking-[0.43em] uppercase">
                        About our furniture
                    </h2>
                    <p className="text-base leading-[1.4] tracking-[-0.01em] text-(--Grey-500)">
                        Our multifunctional collection blends design and function to suit your individual taste. Make
                        each room unique, or pick a cohesive theme that best express your interests and what inspires
                        you. Find the furniture pieces you need, from traditional to contemporary styles or anything in
                        between. Product specialists are available to help you create your dream space.
                    </p>
                </div>

                <img src={backgroundLight} alt="White chair in a bright white room" className={imageClass} />
            </section>
        </main>
    )
}