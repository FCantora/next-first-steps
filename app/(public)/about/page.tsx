import type { Metadata } from "next";

export const metadata: Metadata = {
 title: 'SEO Title',
 description: 'SEO Description',
};

export default function AboutPage() {
  return (
    <>
      <p className="text-xl">About Page</p>
    </>
  );
}
