import Image from "next/image";
import Link from "next/link";

export default function AnimalCard({ animal }) {
  return (
    <div className="card flex flex-col h-full bg-white dark:bg-gray-800 transition-transform hover:scale-105">
      {/* Image Section -  */}
      <div className="relative w-full h-48">
        <Image 
          src={animal.image} 
          alt={animal.name} 
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-xl font-bold text-[var(--jemima-green)] dark:text-green-400">
          {animal.name}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 italic mb-2">
          {animal.species}
        </p>
        <p className="text-gray-700 dark:text-gray-200 line-clamp-3 mb-4 flex-grow">
          {animal.description}
        </p>

        {/* Master/Detail Link - s */}
        <Link 
          href={`/animals/${animal.id}`} 
          className="btn-primary text-center mt-auto"
        >
          Read More & Adopt
        </Link>
      </div>
    </div>
  );
}