import "./globals.css";
import SmoothScroll from "@/components/common/smooth-scroll/SmoothScroll"; // apna actual path daal dena
import Navbar from "@/components/common/navbar/Navbar"; // apna actual path daal dena
import Footer from "@/components/common/footer/Footer"; // apna actual path daal dena

export const metadata = {
  title: "Norfolk | Independent thinking. Shared ambition. Lasting value.",
  description:
    "Norfolk is built on independent thinking, shared ambition and lasting value.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{backgroundColor:"rgba(255, 251, 237, 1)"}}>
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}