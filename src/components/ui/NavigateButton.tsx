"use client";

import { useRouter } from 'next/navigation';

const NavigateButton = ({ path='', title='', className="" }) => {

    const router = useRouter();

    const handleClick = () => {
        const audio = new Audio("/sounds/navigate-sound.mp3");
        audio.play().catch((error) => {
            console.error(`Audio playback failed\nError: ${error.message}`)
        })
        setTimeout(() => {
            router.push(path)
        }, 100)
    }

    return (
        <button
        onClick={handleClick}
        className={`py-2 px-4 bg-white text-black font-semibold transition-transform duration-150 active:scale-95 cursor-pointer rounded-4xl ${className}`}>
            {title}
        </button>
    )
}

export default NavigateButton;