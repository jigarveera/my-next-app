import type { Metadata } from 'next';

const Button = ({ link="", children="", className="" }) => {
    return (
        <button
        className={`px-4 py-2 bg-white rounded-2xl text-black text-xl font-semibold hover:text-white hover:bg-black transition duration-500 delay-200 cursor-pointer border-none hover:border border-white border-[2px]} ${className}`}>
            <a href={link}>
                {children}
            </a>
        </button>
    )
}

export const metadata: Metadata = {
    title: "Contact",
    description: "Contact Jigar Veera using this page"
}

const Contact = () => {
    return (
        <main
        className="w-full flex flex-col justify-between items-center gap-[16px]">
            <h1>Welcome to contact page</h1>
            <div
            className="w-full flex justify-center gap-[8px]">
                <Button link="tel:+919372887948" children="Call us" />
                <Button link="goto:jig555ops@gmail.com" children="Email us" />
                
            </div>
        </main>
    )
}

export default Contact