import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My App",
  description: "Next.js App with Auth Routing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <html lang="en">
    
      <body>
        <div className="inset-0">
          <div className="w-[750px] h-[1920px] bg-linear-to-r from-[#888AD1] via-[#F96927] to-[#FC909B] opacity-50 blur-[260px] rotate-[-31deg] absolute-top-[540] -left-[49px] translatey-0.5"></div>
          <div className="w-[320px] h-[500px] bg-linear-to-r from-[#F96927] to-[#FC909B] opacity-50 blur-[260px] rotate-[-60deg] absolute top-[60px] -right-[70px] translatey-0.5"></div>
          <div className="absolute -top-[100px] -right-[100px]"><img src="/images/pink-headphones-wireles-blur.png" alt="" width={800} /></div>
        </div>
        {children}
      </body>
    </html>
  );
}
