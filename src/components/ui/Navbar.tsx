import Link from 'next/link';
import { usePathname } from 'next/navigation';

const pages = [
    { id: 0, href:'/', title: 'Home' },
    { id: 1, href:'/about', title: 'About' },
    { id: 2, href:'/contact', title: 'Contact' },
    { id: 3, href:'/events', title: 'Events' },
]

const Navbar = () => {

    const pathname = usePathname();


    return (
        <nav
        className="flex gap-6">
            {pages.map((page) => (
                <Link
                key={page.id}
                href={page.href}
                className={`py-2 px-4 rounded-3xl ${
                    pathname === page.href 
                    ? "bg-white text-black hover:scale-102 transition-transform duration-200"
                    : "text-gray-300 hover:text-gray-100 transition-colors duration-100 ease-in-out"
                }`}>
                    {page.title}
                </Link>
            ))}
        </nav>
    )
}

export default Navbar;