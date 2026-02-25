import Image from "next/image";
import hero from "../image/klab offers.png";
import laser from "../image/laser.png";
import scan from "../image/scan.png";
import vynle from "../image/vynle.png";

// Import your machine images (ensure these filenames match your VS Code sidebar)
import laserCutter from "../image/Suvinior.png"; 

export default function Services() {
  return (
    <section className="w-full bg-white">
      {/* --- HERO SECTION --- */}
      <div className="relative w-full h-[60vh] md:h-[75vh]">
        <Image 
          src={hero} 
          alt="Our Service Banner" 
          fill 
          className="object-cover" 
          priority 
        />
        {/* Text Overlay matching your screenshot */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-center px-4">
          <p className="text-white uppercase tracking-[0.3em] text-sm mb-2">To Do List</p>
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-6">Our Service</h1>
          <p className="max-w-2xl text-white text-lg md:text-xl leading-relaxed">
            K-Lab offers courses and hands-on training in digital manufacturing, 
            including engraving and molding, allowing participants to create items 
            using modern machinery.
          </p>
        </div>
      </div>

      {/* --- MACHINE DETAILS SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* Row 1: Laser Cutter */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-2xl font-black uppercase mb-4">Laser Cutter</h2>
            <p className="text-gray-600 leading-relaxed">
              A laser cutter for souvenir work is a machine that uses a high-powered 
              laser beam to cut, engrave, or etch materials like wood, acrylic, 
              leather, paper, and metal. It allows for precise and intricate designs.
            </p>
          </div>
          <div className="flex-1">
            <Image src={laser} alt="Laser Cutter Machine" width={600} height={400} className="rounded-lg" />
          </div>
        </div>

        {/* Row 2: Laser Making (Reversed) */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="flex-1">
            <h2 className="text-2xl font-black uppercase mb-4">Laser Making</h2>
            <p className="text-gray-600 leading-relaxed">
              Metal keychains & coins - Custom logos or text. Wooden souvenirs - Engraved 
              patterns or cultural symbols. Leather wallets & accessories.
            </p>
          </div>
          <div className="flex-1 text-center">
            {/* Placeholder for your second machine image */}
            <div className="h-64 w-full rounded-lg flex items-center justify-center">
                <Image src={scan} alt="Laser Cutter Machine" width={400} height={200} className="rounded-lg" />
            </div>
          </div>
        </div>

        {/* Row 3: Vinyl Cutter */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-2xl font-black uppercase mb-4">Vinyl Cutter</h2>
            <p className="text-gray-600 leading-relaxed">
              A vinyl cutter is a machine that uses a small blade to cut designs 
              from thin materials like adhesive vinyl, heat transfer vinyl (HTV), 
              paper, and stickers.
            </p>
          </div>
          <div className="flex-1 text-center">
            <div className="bg-gray-100 h-64 w-full rounded-lg flex items-center justify-center">
                <Image src={vynle} alt="Laser Cutter Machine" width={600} height={400} className="rounded-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* --- CLIENT LOGO GRID SECTION --- */}
    </section>
  );
}