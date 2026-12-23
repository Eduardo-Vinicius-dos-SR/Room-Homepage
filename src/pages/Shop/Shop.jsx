import desktop from '../../assets/images/desktop-image-hero-2.jpg'
import mobile from '../../assets/images/mobile-image-hero-2.jpg'

import PageHero from '../../components/PageHero/PageHero'
import ArrowLink from '../../components/ArrowLink/ArrowLink'
import products from '../../data/products'

export default function Shop() {
    return (
        <>
            <title>Shop | Room</title>
            
            <PageHero title="Shop our collection" image={{ desktop, mobile }} />

            <section aria-labelledby="products-title" className="px-8 py-14 lg:px-16 lg:py-20">
                <h2 id="products-title" className="text-[14px] font-bold tracking-[0.5em] uppercase">
                    All products
                </h2>

                <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map(({ id, name, description, price, image, alt }) => (
                        <li key={id} className="flex flex-col gap-4">
                            <img src={image} alt={alt} className="aspect-[4/3] w-full object-cover" />
                            <div className="flex items-baseline justify-between gap-4">
                                <h3 className="text-xl font-bold">{name}</h3>
                                <p className="font-semibold">${price}</p>
                            </div>
                            <p className="text-base leading-[1.4] text-(--Grey-500)">{description}</p>
                        </li>
                    ))}
                </ul>

                <div className="mt-16 flex flex-col gap-3">
                    <p className="text-base leading-[1.4] text-(--Grey-500)">Can’t find what you need?</p>
                    <ArrowLink to="/contact">Contact us</ArrowLink>
                </div>
            </section>
        </>
    )
}
