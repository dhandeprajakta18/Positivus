import "./globals.css";

export const metadata = { title: "Positivus — Digital Marketing Agency", description: "Digital marketing services that help businesses grow online." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
