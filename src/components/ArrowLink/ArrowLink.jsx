import { Link } from 'react-router-dom'

import ArrowIcon from '../ArrowIcon/ArrowIcon'

export default function ArrowLink({ to, children }) {
    return (
        <Link
            to={to}
            className="mt-4 inline-flex w-max items-center gap-5 text-[15px] font-semibold tracking-[0.85em] uppercase transition-colors duration-300 hover:text-(--Grey-500) focus-visible:outline-2 focus-visible:outline-offset-4"
        >
            <span>{children}</span>
            <ArrowIcon />
        </Link>
    )
}
