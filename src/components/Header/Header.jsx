import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import hamburger from '../../assets/images/icon-hamburger.svg'
import close from '../../assets/images/icon-close.svg'

const links = [
    { name: 'home', to: '/' },
    { name: 'shop', to: '/shop' },
    { name: 'about', to: '/about' },
    { name: 'contact', to: '/contact' },
]

const fade = 'transition-all duration-300 motion-reduce:transition-none'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current'

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        if (!isMenuOpen) return
        const onKeyDown = (e) => e.key === 'Escape' && setIsMenuOpen(false)
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [isMenuOpen])

    return (
        <>
            <header
                className={`${isMenuOpen ? 'fixed bg-(--White) text-(--Black)' : 'absolute text-white'}
                    top-0 left-0 z-20 flex h-[110px] w-full items-center justify-between px-6 ${fade}
                    lg:absolute lg:h-[138px] lg:justify-start lg:gap-14 lg:bg-transparent lg:px-16 lg:text-white`}
            >
                <button
                    type="button"
                    className={`cursor-pointer lg:hidden ${focus}`}
                    aria-expanded={isMenuOpen}
                    aria-controls="main-nav"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <img src={isMenuOpen ? close : hamburger} alt={isMenuOpen ? 'Close menu' : 'Open menu'} />
                </button>

                <Link
                    to="/"
                    className={`${isMenuOpen ? 'invisible opacity-0' : ''} absolute left-1/2 -translate-x-1/2 text-[28px] tracking-wide ${fade} ${focus}
                        lg:visible lg:static lg:translate-x-0 lg:opacity-100`}
                >
                    room
                </Link>

                <nav
                    id="main-nav"
                    className={`${isMenuOpen ? 'visible opacity-100 translate-x-0' : 'invisible opacity-0 translate-x-4'}
                        ${fade} lg:visible lg:translate-x-0 lg:opacity-100`}
                >
                    <ul className="flex items-center gap-[clamp(0.75rem,8.5vw,2rem)] text-base font-extrabold max-[340px]:text-sm">
                        {links.map(({ name, to }) => (
                            <li key={name}>
                                <NavLink
                                    to={to}
                                    className={({ isActive }) => `nav-link ${focus} ${isActive ? 'after:w-1/2' : ''}`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>

            <div
                className={`${isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'} fixed inset-0 z-10 bg-black/50 ${fade} lg:hidden`}
                aria-hidden="true"
                onClick={() => setIsMenuOpen(false)}
            />
        </>
    )
}
