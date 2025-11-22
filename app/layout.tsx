import "./globals.css";
import Sidebar from "./Sidebar";

export const metadata = {
  title: "Faceless Factory",
  description: "AI Video Automation by Anton's Toybox",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <div className="flex min-h-screen">
          
          {/* Sidebar (client component) */}
          <Sidebar />

          {/* Main content */}
          <main className="flex-1 p-10">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}
