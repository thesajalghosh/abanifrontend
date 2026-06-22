import "./globals.css";
import Providers from "./providers";
import React from "react";

export const metadata = {
  title: "The Abani",
  description: "Salon and Spa Services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
