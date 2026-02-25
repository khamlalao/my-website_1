import Image from 'next/image'
import suviniorImg from '../image/Suvinior.png';

export default function Hero() {
  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-4xl font-bold mb-4">
            Technology meets Lao craftsmanship
          </h2>
          <p className="text-gray-600 mb-6">
            Laser cutting, CNC carving and 3D printing souvenirs.
          </p>
        </div>
        <div className="bg-gray-300 rounded-xl h-64">
            <Image 
        src={suviniorImg} 
        alt="Suvinior Logo" 
        priority // Good for hero images to load faster
      />
        </div>
      </div>
    </section>
  );
}