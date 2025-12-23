import Footer from "../components/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative z-1">
      {/* Centered Content */}
        <div className="w-full p-10">
          {children}
        </div>

      <Footer />
    </div>
  );
}
