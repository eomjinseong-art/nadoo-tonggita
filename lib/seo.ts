import { SITE_NAME, SITE_URL } from "@/lib/site";

export function pageMeta(path: string, title: string, description: string) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website" as const, locale: "ko_KR", url, siteName: SITE_NAME, title: `${title} · ${SITE_NAME}`, description },
  };
}
