import "./globals.css";

export const metadata = {
  title: "FUTURE CITY AI",
  description: "आपका अपना AI सहायक। हिंदी और English में सवाल पूछें।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
