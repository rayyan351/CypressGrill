import "./globals.css";
import "../styles/navbar.css";
import "../styles/footer.css";
import "../styles/hero.css";
import "../styles/about.css";
import "../styles/menu.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Cypress Grill",
  description: "Modern Restaurant Website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
