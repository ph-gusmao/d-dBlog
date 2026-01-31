import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The D&D - O Blog de D&D",
  description: "Descrição provisória",
};

type RootLayoutProps = {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>
) {
  return (
    <html lang="pt-BR">
      <body>
        <header>Header</header>
        {children}
        <footer>Footer</footer>
      </body>
    </html>
  );
}
