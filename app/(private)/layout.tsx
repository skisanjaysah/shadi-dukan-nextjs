import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import "./index.css";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const token = (await cookies()).get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col">

      {/* HEADER */}
      <Header />

      <div className="flex flex-1">

        {/* SIDEBAR */}
        <Sidebar />

        {/* PAGE CONTENT */}
        <main className="flex-1 p-8 bg-gray-50">
          {children}
        </main>

      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
