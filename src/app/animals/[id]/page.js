import animals from "@/data/animals.json";
import Link from "next/link";
import Image from "next/image";

// This helps Next.js know which pages to build
export async function generateStaticParams() {
  return animals.map((animal) => ({
    id: animal.id.toString(),
  }));
}

export default async function AnimalDetailPage({ params }) {
  // Await params for Next.js 15+
  const { id } = await params;
  
  const animal = animals.find((a) => a.id.toString() === id);

  if (!animal) {
    return <div className="text-center py-20">Animal not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden my-10 border border-gray-200 dark:border-gray-700">
      
      {/* Large Hero Image */}
      <div className="relative w-full h-96">
        <Image 
          src={animal.image} 
          alt={animal.name} 
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="p-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-[var(--jemima-green)] mb-2">
              {animal.name}
            </h1>
            <span className="inline-block bg-orange-100 text-orange-800 text-sm px-3 py-1 rounded-full font-semibold mb-6">
              {animal.species} — {animal.status}
            </span>
          </div>
          
          {/* Donation Call to Action */}
          <button className="bg-[var(--jemima-accent)] text-white font-bold py-3 px-6 rounded-lg shadow hover:bg-red-700 transition">
            Sponsor {animal.name}
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-4 border-b pb-2">About {animal.name}</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
          {animal.description}
        </p>

        <Link href="/animals" className="text-[var(--jemima-green)] font-bold hover:underline">
          &larr; Back to all animals
        </Link>
      </div>
    </div>
  );
}