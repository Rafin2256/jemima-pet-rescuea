import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Jemima British Pet Rescue",
  description: "Adopt british wildlife and support our cause.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container mx-auto p-4">
            {children}
        </main>
      </body>
    </html>
  );
}