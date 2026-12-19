import heroDesktop1 from "../assets/images/desktop-image-hero-1.jpg"
import heroDesktop2 from "../assets/images/desktop-image-hero-2.jpg"
import heroDesktop3 from "../assets/images/desktop-image-hero-3.jpg"

import heroMobile1 from '../assets/images/mobile-image-hero-1.jpg'
import heroMobile2 from '../assets/images/mobile-image-hero-2.jpg'
import heroMobile3 from '../assets/images/mobile-image-hero-3.jpg'


const slides = [
    {
        id: 1,
        title: "Discover innovative ways to decorate",
        description: "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.",
        image: { desktop: heroDesktop1, mobile: heroMobile1 },
        alt: "White designer chairs around a wooden table with a bonsai tree",
    },
    {
        id: 2,
        title: "We are available all across the globe",
        description: "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.",
        image: { desktop: heroDesktop2, mobile: heroMobile2 },
        alt: "Yellow and pale green plastic chairs against a gray wall",
    },
    {
        id: 3,
        title: "Manufactured with the best materials",
        description: "Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.",
        image: { desktop: heroDesktop3, mobile: heroMobile3 },
        alt: "Black folding chair with a padded seat in dim light",
    },
]

export default slides
