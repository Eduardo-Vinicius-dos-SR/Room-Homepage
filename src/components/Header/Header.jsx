import hamburger from '../../assets/images/icon-hamburger.svg'
import close from '../../assets/images/icon-close.svg'
import { useState } from 'react'

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const links = [{name: 'home', link: '#'}, {name: 'shop', link: '#'}, {name: 'about', link: '#'}, {name: 'contact', link: '#'}]
    const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current'

    return (<>
        <header className={`${isMenuOpen ? "py-15 bg-(--White) top-0 pr-6 text-(--Black)" : "top-3 pt-2 pr-10 text-white"} fixed left-0 w-full h-20 pl-6 flex items-center justify-center z-20 transition-all duration-300 motion-reduce:transition-none`}>
            <button
                type="button" className={`cursor-pointer menu ${focus}`} aria-expanded={isMenuOpen} aria-controls="main-nav" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <img
                    src={isMenuOpen ? close : hamburger}
                    alt={isMenuOpen ? 'Close menu' : 'Open menu'}
                />
            </button>
            <h1 className={`${isMenuOpen ? 'invisible opacity-0' : 'visible opacity-100'} text-[26px] tracking-wide font-semibold mx-auto transition-all duration-200 motion-reduce:transition-none`}>room</h1>
            <nav id="main-nav" className={`${isMenuOpen ? 'visible opacity-100 translate-x-0' : 'invisible opacity-0 translate-x-4'} absolute right-6 transition-all duration-300 motion-reduce:transition-none`}>
                <ul className="nav-list flex items-center gap-6 font-extrabold text-[13px]">
                    {links.map((item) => (
                        <li key={item.name}><a href={item.link} className={`nav-link ${focus}`} rel="noopener noreferrer">{item.name}</a></li>
                    ))}
                </ul>
            </nav>
        </header>
        <div
            className={`${isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'} fixed inset-0 bg-black/50 z-10 transition-all duration-300 motion-reduce:transition-none`}
            aria-hidden="true" onClick={() => setIsMenuOpen(false)} />
    </>
    )
}