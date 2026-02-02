import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center space-y-6">
      
      {/* Hero Section */}
      <h1 className="text-5xl font-extrabold text-[var(--jemima-green)]">
        Jemima British Pet Rescue
      </h1>
      
      <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl">
        Dedicated to the rescue, rehabilitation, and release of British wildlife. 
        Join us in protecting our local badgers, hedgehogs, and foxes.
      </p>

      {/* Call to Actions */}
      <div className="flex space-x-4 mt-8">
        <Link href="/animals" className="btn-primary text-lg px-8 py-3">
          Adopt / Sponsor
        </Link>
        <Link href="/members" className="bg-orange-600 text-white font-bold py-3 px-8 rounded hover:bg-orange-700 transition">
          Member's Events
        </Link>
      </div>

      {/* Fitness for Purpose: Donation Info */}
      <div className="mt-12 p-6 bg-green-50 dark:bg-gray-800 border border-green-200 rounded-lg max-w-lg">
        <h3 className="text-lg font-bold text-green-800 dark:text-green-400 mb-2">
          Support Our Cause
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          We are a charity relying entirely on public donations. 
          Your support helps feed a hedgehog for a week!
        </p>
      </div>

    </div>
  );
}