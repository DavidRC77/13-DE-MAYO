import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Pawcare – Reserva de Mascotas",
  description: "Sistema de reserva de cuidado de mascotas"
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
