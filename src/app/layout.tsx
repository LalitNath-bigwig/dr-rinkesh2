import type { Metadata, Viewport } from "next";
import { Lexend, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { contact, doctor, locations } from "@/lib/site";

const display = Lexend({ subsets: ["latin"], variable: "--font-lexend", weight: ["400", "500", "600"] });
const body = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito" });

const description =
  "Dr. Rinkesh Kumar Bansal, Director & Unit Head of Gastroenterology at Fortis Memorial Research Institute, Gurugram. Expert care for stomach, liver, pancreas and bile duct problems, with endoscopy, EUS and liver transplant care. Book an appointment.";

export const metadata: Metadata = {
  title: "Dr. Rinkesh Kumar Bansal | Gastroenterologist & Liver Specialist in Gurugram",
  description,
  openGraph: { title: "Dr. Rinkesh Kumar Bansal | Gastroenterologist, Fortis Gurugram", description, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#1d6fd8" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: doctor.name,
  jobTitle: doctor.role,
  medicalSpecialty: ["Gastroenterologic", "Hepatologic"],
  telephone: contact.phone,
  knowsLanguage: ["English", "Hindi"],
  worksFor: locations.map((l) => ({ "@type": "Hospital", name: l.name, address: l.address })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body suppressHydrationWarning>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
