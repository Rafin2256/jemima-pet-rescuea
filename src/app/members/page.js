"use client";
import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { useRouter } from "next/navigation";

export default function MembersPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (!currentUser) {
        // If not logged in, kick them back to login page
        router.push("/login"); 
      } else {
        setUser(currentUser);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  //if (loading) return <div className="text-center mt-10">Loading Member's Area...</div>;
  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* Welcome Message */}
      <div className="bg-[var(--jemima-light-green)] p-6 rounded-lg mb-8 text-center border border-green-200">
        <h1 className="text-3xl font-bold text-[var(--jemima-green)] mb-2">
          Welcome, Friend of the Animals!
        </h1>
        <p>You are logged in as: <strong>{user.email}</strong></p>
        <button 
            onClick={() => auth.signOut()} 
            className="text-sm text-red-600 underline mt-2 hover:text-red-800"
        >
            Sign Out
        </button>
      </div>

      {/* Personalised voucher for a free ticket" */}
      <div className="border-4 border-dashed border-[var(--jemima-accent)] bg-orange-50 p-8 rounded-xl text-center mb-10 relative shadow-lg">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--jemima-accent)] text-white px-4 py-1 rounded font-bold uppercase text-sm tracking-wide">
          Member Exclusive
        </div>
        <h2 className="text-4xl font-black text-gray-800 mb-2">FREE ENTRY TICKET</h2>
        <p className="text-lg text-gray-600 mb-4">Valid for one adult entry to the Jemima British Pet Rescue Centre.</p>
        
        {/* Dynamic Voucher Code based on User ID */}
        <div className="font-mono text-3xl bg-white border-2 border-gray-300 inline-block px-8 py-4 rounded tracking-widest text-gray-800">
          JEMIMA-{user.uid.slice(0, 5).toUpperCase()}
        </div>
        
        <p className="text-xs text-gray-400 mt-2">Present this code at the reception desk.</p>
      </div>

      {/*  "Details of special events" */}
      <h2 className="text-2xl font-bold mb-6 text-[var(--jemima-green)] border-b pb-2">
        Upcoming Member Events
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        
        <div className="card p-6 bg-white dark:bg-gray-800 border rounded shadow">
          <h3 className="text-xl font-bold mb-2">🦉 Owl Photography Night</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Join us for a silent evening observing our Barn Owls in their natural habitat. 
            Bring your camera for this exclusive opportunity.
          </p>
          <span className="block font-bold text-[var(--jemima-accent)]">Date: 15th October, 7:00 PM</span>
        </div>

        <div className="card p-6 bg-white dark:bg-gray-800 border rounded shadow">
          <h3 className="text-xl font-bold mb-2">🦔 Hedgehog Release Day</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Help the keepers release our rehabilitated hedgehogs back into the wild. 
            Suitable for families and children.
          </p>
          <span className="block font-bold text-[var(--jemima-accent)]">Date: 22nd October, 10:00 AM</span>
        </div>

      </div>
    </div>
  );
}