import type { Metadata } from "next";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bevbo Beverages – Premium Popping Boba, Syrups & Powder Mixes",
  description:
    "Premium popping boba, flavoured syrups, and powder mixes — designed for homes, cafés, and every occasion in between.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
          <Toaster position="top-right" richColors />
        </CartProvider>
      </body>
    </html>
  );
}
