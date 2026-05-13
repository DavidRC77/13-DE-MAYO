import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Pawcare – Booking",
  description: "Pet care booking system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
