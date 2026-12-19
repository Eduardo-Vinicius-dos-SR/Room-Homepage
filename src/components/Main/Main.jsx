import hero1 from '../../assets/images/mobile-image-hero-1.jpg'
import hero2 from '../../assets/images/mobile-image-hero-2.jpg'
import hero3 from '../../assets/images/mobile-image-hero-3.jpg'
const heroImages = [hero1, hero2, hero3]

import arrow from '../../assets/images/icon-arrow.svg'
import arrowLeft from '../../assets/images/icon-angle-left.svg'
import arrowRight from '../../assets/images/icon-angle-right.svg'
import backgroundLight from '../../assets/images/image-about-light.jpg'
import backgroundDark from '../../assets/images/image-about-dark.jpg'


import { useState } from 'react'

export default function Main() {
    const [heroImage, setHeroImage] = useState(heroImages[0]);

    function handleHero(direction) {
        if (direction === 'left') {
            setHeroImage(heroImages[(heroImages.indexOf(heroImage) - 1 + heroImages.length) % heroImages.length]);
        } else if (direction === 'right') {
            setHeroImage(heroImages[(heroImages.indexOf(heroImage) + 1) % heroImages.length]);
        }
    }

    return (
        <main className="bg-gray-100">
            <div>
                <div>
                    <div className="relative">
                        <img src={heroImage} alt="Hero" />
                        <div className="absolute bottom-0 right-0 flex bg-black">
                            <button className="cursor-pointer px-6 py-5 hover:bg-(--Grey-800)" onClick={() => handleHero('left')}><img src={arrowLeft} alt="left slider" className="w-2.5 " /></button>
                            <button className="cursor-pointer px-6 py-5 hover:bg-(--Grey-800)" onClick={() => handleHero('right')}><img src={arrowRight} alt="right slider" className="w-2.5" /></button>
                        </div>
                    </div>
                </div>
                <div>
                    <h2 className="text-3xl font-semibold">Discover innovative ways to decorate</h2>
                    <p className="text-gray-600">We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.</p>
                    <a href="#shop"><p>Shop now</p> <img src={arrow} alt="" /></a>
                </div>
            </div>
            <div>
                <img src={backgroundDark} alt="" />
                <div>
                    <h2>About our furniture</h2>
                    <p>Our multifunctional collection blends design and function to suit your individual taste. Make each room unique, or pick a cohesive theme that best express your interests and what inspires you. Find the furniture pieces you need, from traditional to contemporary styles or anything in between. Product specialists are available to help you create your dream space.</p>
                </div>
            </div>
            <div><img src={backgroundLight} alt="" /></div>

        </main >
    )
}
//  We are available all across the globe With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today. Shop now Manufactured with the best materials Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office. 