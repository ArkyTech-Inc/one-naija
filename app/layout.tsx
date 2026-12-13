import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "One Naija — raise and follow the issues in your community",
    template: "%s | One Naija",
  },
  description:
    "One Naija is a civic reporting platform in development. It is designed to let verified residents report local issues, follow their status and see the public offices serving their area, organised around their Local Government Area.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className="antialiased">
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
