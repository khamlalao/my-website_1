import Image from 'next/image';
import Link from 'next/link';
// Assuming your logo is Suvinior.png based on your sidebar
import Logo from '../image/tech.png'; 
// Import your social icons if you have them as SVG/PNG
import Facebook from '../image/ficon.png'; 
import Whatsapp from '../image/whatsapp icon.avif';
import Tiktok from '../image/tiktok.webp';

export default function Footer() {
  return (
    <footer className="w-full py-10 px-6 border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        
        {/* Left: Logo & Address */}
        <div className="flex-1">
          <Image src={Logo} alt="Tech Hand Logo" width={180} height={60} />
          
        </div>

        {/* Center: Navigation Links */}
        {/* Center: Navigation Links and Location */}
<div className='flex flex-col items-center flex-1'> 
  {/* Nav Links */}
  <div className="flex justify-center gap-8 font-semibold text-gray-800">
    <Link href="/">Home</Link>
    <Link href="/services">Service</Link>
    <Link href="/product">Product</Link>
    <Link href="/blog">Blog</Link>
    <Link href="/contact" className="bg-indigo-100 text-blue-600 px-6 py-1 rounded-full">
      Contact
    </Link>
  </div>

  {/* Location - Now Centered */}
  <div className="mt-12 flex items-center justify-center gap-2 text-gray-400 text-sm tracking-wide">
    <span className="text-base">📍</span>
    <p>Vatnak, Sisatanak District, Vientiane Capital, Lao PDR</p>
  </div>
</div>
        {/* Right: Socials & Contact Info */}
        <div className="flex-1 flex flex-col items-end gap-3 text-sm text-gray-600">
          <div className="flex gap-3 mb-2">
            <Image src={Facebook} alt="FB" width={30} height={30} />
            <Image src={Whatsapp} alt="WA" width={30} height={30} />
            <Image src={Tiktok} alt="TK" width={30} height={30} />
          </div>
          <div className="flex items-center gap-2">
            <span>✉️</span> Noyyauinthavong@gmail.com
          </div>
          <div className="flex items-center gap-2">
            <span>📞</span> +856 20 95665655
          </div>
        </div>

      </div>
    </footer>
  );
}