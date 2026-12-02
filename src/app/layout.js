import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "মরিয়া সরকার প্রাথমিক বিদ্যালয়",
  description: "Created by Touhid Hasan",
  icons: {
    icon: "/school.png",
    apple: "/school.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body
        className=" container mx-auto min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <main>
          <Navbar />
          {children}
        </main>
      </body>
    </html>
  );
}
