import { useState } from 'react'

import desktop from '../../assets/images/desktop-image-hero-3.jpg'
import mobile from '../../assets/images/mobile-image-hero-3.jpg'

import PageHero from '../../components/PageHero/PageHero'

const fields = [
    { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
    { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
]

const inputClass =
    'w-full border border-(--Grey-500) px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2'

export default function Contact() {
    const [sent, setSent] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        e.target.reset()
        setSent(true)
    }

    return (
        <>
            <PageHero title="Contact us" image={{ desktop, mobile }} />

            <section aria-labelledby="contact-title" className="px-8 py-14 lg:grid lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-20">
                <div className="flex flex-col gap-4">
                    <h2 id="contact-title" className="text-[14px] font-bold tracking-[0.5em] uppercase">
                        Get in touch
                    </h2>
                    <p className="text-base leading-[1.4] text-(--Grey-500)">
                        Any questions about our products or your order? Send us a message and a product specialist
                        will reply as soon as possible.
                    </p>
                    <p className="text-base leading-[1.4]">hello@room.example</p>
                </div>

                <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-6 lg:mt-0">
                    {fields.map(({ id, label, ...rest }) => (
                        <div key={id} className="flex flex-col gap-2">
                            <label htmlFor={id} className="font-semibold">{label}</label>
                            <input id={id} name={id} required className={inputClass} {...rest} />
                        </div>
                    ))}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="font-semibold">Message</label>
                        <textarea id="message" name="message" rows="5" required className={inputClass} />
                    </div>

                    <button
                        type="submit"
                        className="w-max cursor-pointer bg-(--Black) px-10 py-4 text-[15px] font-semibold tracking-[0.5em] text-white uppercase transition-colors duration-300 hover:bg-(--Grey-800) focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                        Send
                    </button>

                    <p role="status" className="min-h-6 font-semibold">
                        {sent && 'Thanks! Your message was sent.'}
                    </p>
                </form>
            </section>
        </>
    )
}
