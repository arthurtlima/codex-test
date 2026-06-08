import type { Metadata } from "next";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "LaunchKit Pro | Venda seu produto digital com clareza",
  description:
    "Landing page profissional para vender um produto digital com oferta clara, prova social, bônus e checkout sem fricção.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
