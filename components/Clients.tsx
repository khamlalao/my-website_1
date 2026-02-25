import Image from 'next/image';
import asean from '../image/asean.png'; // Use your actual image names
import laopdr from '../image/laopdr.png';
import laosimply from '../image/laos simply.png'; // Use actual filename
import lafolie from '../image/lafolie.png';

export default function Clients() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-2xl font-bold mb-6">Our Clients</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 flex justity-center">
          <div className="rounded" >
            <Image src={asean} alt="Souvenir Kit" className="rounded-lg shadow-sm" />
          </div>
          <div className=" rounded" >
            <Image src={laopdr} alt="Souvenir Kit" className="rounded-lg shadow-sm" />
          </div>
          <div className=" rounded" >
            <Image src={laosimply} alt="Souvenir Kit" className="rounded-lg shadow-sm" />
          </div>
          <div className=" rounded" >
            <Image src={lafolie} alt="Souvenir Kit" className="rounded-lg shadow-sm" />
          </div>
        </div>
      </div>
    </section>
  );
}