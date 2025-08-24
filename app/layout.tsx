import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import NavBar from "@/components/layout/NavBar";
import Container from "@/components/layout/Conatainer";
import SocketProvider from "@/providers/SocketProvider";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VidChat",
  description: "Video call app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
       <html lang="en">
      <body className={cn("relative", geistSans.variable, geistMono.variable, "antialiased")}>
        <SocketProvider>
          <main className="flex flex-col min-h-screen bg-secondary">
          <NavBar/>
            <Container>
              {children}
            </Container>
        </main>
        </SocketProvider>
      </body>
    </html>
    </ClerkProvider>
   
  );
}
