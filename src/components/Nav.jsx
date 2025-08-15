import Link from 'next/link';

const Nav = () => (
  <nav className="flex gap-4 justify-center mb-6">
    <Link href="/" className="text-blue-600 hover:underline">Home</Link>
    <Link href="/about" className="text-blue-600 hover:underline">About</Link>
  </nav>
);

export default Nav;