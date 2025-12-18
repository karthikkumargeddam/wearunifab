import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { CartProvider } from "@/context/cart-context";

export const metadata = {
  title: "UniFab Clothing | Ecommerce",
  description: "Custom workwear & clothing store built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <CartProvider>
          <SiteHeader />
          <main className="bg-slate-900">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
