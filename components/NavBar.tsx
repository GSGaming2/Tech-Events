import Link from 'next/link'
import Image from 'next/image'

const NavBar = () => {
    return (
        <header>
            <nav>
                <Link href="/" className="logo">
                    <Image src="/icons/logo.png" alt="logo" height={24} width={24} />
                </Link>

                <ul>
                    <Link href="/">Home</Link>
                    <Link href="/">Events</Link>
                    <Link href="/">Create Events</Link>
                </ul>
            </nav>
        </header>
    )
}
export default NavBar
