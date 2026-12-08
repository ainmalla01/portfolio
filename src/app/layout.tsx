import type { Metadata } from "next";
import { Geist, Geist_Mono,Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import Header from "./section/header";
import Footer from "./section/footer";
import Home from "./section/Home";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const share_tech = Share_Tech_Mono({
  weight: "400",
  variable: "--font-share-tech-mono",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "MyPortfolio",
  description: "Web developer from Nepal",
};



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
     {children}
  
       
        <Footer/>
        
      
      </body>
    </html>
  );
}
