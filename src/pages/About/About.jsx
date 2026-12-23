import desktop from '../../assets/images/desktop-image-hero-1.jpg'
import mobile from '../../assets/images/mobile-image-hero-1.jpg'
import dark from '../../assets/images/image-about-dark.jpg'

import PageHero from '../../components/PageHero/PageHero'
import ArrowLink from '../../components/ArrowLink/ArrowLink'

const values = [
    { title: 'Design', text: 'Every piece balances form and function, so it looks good and works every day.' },
    { title: 'Quality', text: 'We choose durable materials and test each product before it reaches your home.' },
    { title: 'Service', text: 'Our specialists help you pick the right furniture, from the first idea to delivery.' },
]

const titleClass = 'text-[14px] font-bold tracking-[0.5em] uppercase'
const textClass = 'text-base leading-[1.4] text-(--Grey-500)'

export default function About() {
    return (
        <>
            <title>About | Room</title>
            
            <PageHero title="About room" image={{ desktop, mobile }} />

            <section aria-labelledby="story-title" className="lg:grid lg:grid-cols-2">
                <img src={dark} alt="Dark room with two armchairs and a round table" className="h-full w-full object-cover" />
                <div className="flex flex-col gap-4 px-8 py-12 lg:justify-center lg:px-16">
                    <h2 id="story-title" className={titleClass}>Our story</h2>
                    <p className={textClass}>
                        room started with a simple idea: good furniture should adapt to the way you live. Three
                        decades later, we design multifunctional pieces for homes and offices in cities all over the
                        world.
                    </p>
                    <p className={textClass}>
                        Our team of designers and product specialists works side by side to turn your ideas into
                        spaces that feel like yours.
                    </p>
                </div>
            </section>

            <section aria-labelledby="values-title" className="px-8 py-14 lg:px-16 lg:py-20">
                <h2 id="values-title" className={titleClass}>What we believe in</h2>
                <ul className="mt-10 grid gap-10 lg:grid-cols-3">
                    {values.map(({ title, text }) => (
                        <li key={title} className="flex flex-col gap-3">
                            <h3 className="text-2xl font-bold">{title}</h3>
                            <p className={textClass}>{text}</p>
                        </li>
                    ))}
                </ul>
                <div className="mt-14">
                    <ArrowLink to="/shop">Shop now</ArrowLink>
                </div>
            </section>
        </>
    )
}
