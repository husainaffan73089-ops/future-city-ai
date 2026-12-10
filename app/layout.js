import "./globals.css";

export const metadata = {
  title: "FUTURE CITY AI",
  description: "Aapka apna AI sahayak",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
