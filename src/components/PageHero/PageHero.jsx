export default function PageHero({ title, image }) {
    return (
        <section className="relative h-[360px] lg:h-[400px]">
            <picture>
                <source media="(min-width: 768px)" srcSet={image.desktop} />
                <img src={image.mobile} alt="" className="h-full w-full object-cover" />
            </picture>
            <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
            <h1 className="absolute inset-x-8 bottom-10 text-4xl leading-[1.05] font-bold text-white lg:inset-x-16 lg:bottom-14 lg:text-5xl">
                {title}
            </h1>
        </section>
    )
}
