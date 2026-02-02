import animals from "@/data/animals.json"; 
import AnimalCard from "@/components/AnimalCard"; 

export const metadata = {
  title: "Meet Our Animals | Jemima Pet Rescue",
  description: "Browse the british wildlife currently in our care.",
};

export default function AnimalsPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-[var(--jemima-green)]">
        Meet Our Residents
      </h1>
      
      {/* Grid Layout for Responsiveness */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {animals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    </div>
  );
}