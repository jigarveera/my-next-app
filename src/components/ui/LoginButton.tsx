"use client"

const LoginButton = () => {

    const handleLogin = () => {
        const audio = new Audio('/sounds/navigate-sound.mp3');
        audio.play().catch((error) => {
            console.error(`Audio playback failed.\nError: ${error.message}`)
        })
    }

    return (
        <button
        onClick={handleLogin}
        className={`py-2 px-4 border-2 bg-white text-black font-bold rounded-3xl active:scale-95 transition:transform cursor-pointer`}>
            Log in
        </button>
    )
}

export default LoginButton;