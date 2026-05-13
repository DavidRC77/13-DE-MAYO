import "./globals.css";

export const metadata = {
  title: "Pawcare – Booking",
  description: "Pet care booking system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
