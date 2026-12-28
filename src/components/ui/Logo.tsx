import Image from "next/image"

const Logo = () => {
    return (
        <Image 
        src={'/logo/logo01.avif'}
        width={20}
        height={20}
        alt='mgt logo'
        />
    )
}

export default Logo