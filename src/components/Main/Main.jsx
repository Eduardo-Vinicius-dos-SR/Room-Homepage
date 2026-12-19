import backgroundLight from '../../assets/images/image-about-light.jpg'
import backgroundDark from '../../assets/images/image-about-dark.jpg'


import HeroSlider from '../HeroSlider/HeroSlider'

export default function Main() {


    return (
        <main className="bg-gray-100">
            <div>
                <HeroSlider />
            </div>
            <div>
                <img src={backgroundDark} className='w-full max-w-[500px]' alt="Dark room with two armchairs and a round table holding a bowl" />
                <div className="flex flex-col px-7 py-10 gap-4">
                    <h2 className="text-lg font-bold font-bold text-[14px] uppercase tracking-[0.5em] pt-2">About our furniture</h2>
                    <p className="text-(--Grey-500) text-base leading-[1.4]">Our multifunctional collection blends design and function to suit your individual taste. Make each room unique, or pick a cohesive theme that best express your interests and what inspires you. Find the furniture pieces you need, from traditional to contemporary styles or anything in between. Product specialists are available to help you create your dream space.</p>
                </div>
            </div>
            <div><img src={backgroundLight} className='w-full max-w-[500px]' alt="White chair in a bright white room" /></div>

        </main >
    )
}