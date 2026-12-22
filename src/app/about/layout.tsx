import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About CekWiki — an open-source tool for verifying information against Wikipedia in eight languages, created and maintained by Adnuri Mohamidi.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
