import type { Metadata } from "next";

type MetaInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function pageMeta({ title, description, path = "", image = "/og.png" }: MetaInput): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, images: [image] },
    twitter: { title, description, images: [image] },
  };
}