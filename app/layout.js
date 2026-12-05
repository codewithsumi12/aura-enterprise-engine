import "./globals.css";

export const metadata = {
  title: "Aura Enterprise Engine",
  description: "Enterprise inventory dashboard for Apex Logistics & Retail Solutions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
