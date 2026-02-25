import Image from 'next/image';
import smallSouvenirs from '../image/small_souvenirs.png';
import premiumPackage from '../image/A premium package.png'; // Use actual filename

export default function About() {
  return (
    <section className="max-w-4xl mx-auto p-8 font-sans text-gray-800">
      {/* Header Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold uppercase mb-4">About Us</h2>
        <p className="leading-relaxed">
          A Welcome Kit can be a great way to introduce your brand, impress 
          customers, and encourage repeat business.
        </p>
      </div>

      {/* Row 1: Image Left, Text Right */}
      <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
        <div className="flex-1">
          <Image src={smallSouvenirs} alt="Souvenir Kit" className="rounded-lg shadow-sm" />
        </div>
        <div className="flex-1">
          <ul className="list-disc list-inside">
            <li>A set of small souvenirs for travelers.</li>
          </ul>
        </div>
      </div>

      {/* Row 2: Text Left, Image Right */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-16">
        <div className="flex-1">
          <Image src={premiumPackage} alt="Premium Package" className="rounded-lg shadow-sm" />
        </div>
        <div className="flex-1 text-right md:text-left">
          <ul className="list-disc list-inside inline-block text-left">
            <li>A premium package for corporate clients or partners.</li>
          </ul>
        </div>
      </div>
        <p>A Welcome Kit in Laos can highlight the country’s culture, traditions, and unique craftsmanship.
        It can be designed for tourists, business partners, or special events to make a lasting impression.</p>
      {/* Vision & Mission Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
        <div className="bg-blue-600 text-white p-6 rounded-md text-center">
          <h3 className="font-bold uppercase mb-2">Vision</h3>
          <p className="text-xs">"To be the go-to source for unique and sustainable Lao souvenirs that offer a genuine cultural experience to every visitor."</p>
        </div>
        <div className="bg-blue-600 text-white p-6 rounded-md text-center">
          <h3 className="font-bold uppercase mb-2">Mission</h3>
          <p className="text-xs">"We aim to provide high-quality, locally made souvenirs in eco-friendly packaging that celebrate the beauty, history, and culture of Laos while supporting local artisans and businesses."</p>
        </div>
      </div>
      
    </section>
  );
}