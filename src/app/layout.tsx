import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DUV Game DAO - Decentralized Gaming Governance",
  description: "Join the ultimate gaming DAO where players vote on game features, developers earn rewards, and the community decides the future of gaming through decentralized governance.",
  keywords: "gaming DAO, decentralized governance, game voting, blockchain gaming, Web3 gaming, DUV tokens",
  authors: [{ name: "DUV DAO Team" }],
  creator: "DUV DAO",
  publisher: "DUV DAO",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://duvdao.com",
    title: "DUV Game DAO - Decentralized Gaming Governance",
    description: "Join the ultimate gaming DAO where players vote on game features, developers earn rewards, and the community decides the future of gaming.",
    siteName: "DUV Game DAO",
  },
  twitter: {
    card: "summary_large_image",
    title: "DUV Game DAO - Decentralized Gaming Governance",
    description: "Join the ultimate gaming DAO where players vote on game features, developers earn rewards, and the community decides the future of gaming.",
    creator: "@duvdao",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-[#171717]">
        {children}
      </body>
    </html>
  );
}
