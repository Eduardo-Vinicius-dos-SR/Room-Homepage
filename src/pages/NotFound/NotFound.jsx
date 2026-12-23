import ArrowLink from '../../components/ArrowLink/ArrowLink'

export default function NotFound() {
    return (
        <>
            <title>Page not found | Room</title>

            <section className="flex min-h-screen flex-col justify-center gap-4 bg-(--Black) px-8 pt-28 pb-16 text-white lg:px-16">
                <h1 className="text-4xl leading-[1.05] font-bold lg:text-5xl">Page not found</h1>
                <p className="text-base leading-[1.4] text-(--Grey-500)">
                    The page you are looking for doesn’t exist or was moved.
                </p>
                <ArrowLink to="/">Back home</ArrowLink>
            </section>
        </>
    )
}
