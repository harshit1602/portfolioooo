import type { Metadata } from "next";
import Link from "next/link";
import { report, site } from "@/content/content";
import { JsonLd } from "@/components/ui/JsonLd";
import { reportJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: report.seo.title,
  description: report.seo.description,
  alternates: { canonical: "/report" },
  openGraph: {
    type: "article",
    url: "/report",
    siteName: site.name,
    title: report.seo.title,
    description: report.seo.description,
    locale: "en_IN",
    images: "/opengraph-image",
  },
  twitter: { card: "summary_large_image", title: report.seo.title, description: report.seo.description, images: "/twitter-image" },
};

export default function ReportPage() {
  const [concept, section, how] = report.columns;

  return (
    <main className="wrap py-10 md:py-16">
      <JsonLd data={reportJsonLd} />
      <Link href="/" className="link text-sm font-semibold">
        ← {site.name}
      </Link>

      <h1 className="mt-10 max-w-[16ch] font-display text-section md:mt-16">{report.title}</h1>
      <p className="mt-6 max-w-[60ch] text-xl">{report.intro}</p>

      <section aria-labelledby="journey-title" className="mt-12 border-t border-fg pt-5">
        <h2 id="journey-title" className="label text-mute">
          {report.journeyLabel}
        </h2>
        <ol className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-2 font-display text-xl md:text-2xl">
          {report.journey.map((j, i) => (
            <li key={j.stage} className="flex items-baseline gap-2">
              <Link href={`/#${j.id}`} className="link">
                <strong className="font-serif font-normal italic">{j.stage}</strong> {j.where}
              </Link>
              <span aria-hidden="true" className="text-mute">
                {i < report.journey.length - 1 ? "→" : ""}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-14 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">{report.title}</caption>
          <thead>
            <tr className="border-b border-fg">
              <th scope="col" className="label w-[24%] py-3 pr-6 text-mute">
                {concept}
              </th>
              <th scope="col" className="label w-[28%] py-3 pr-6 text-mute">
                {section}
              </th>
              <th scope="col" className="label py-3 text-mute">
                {how}
              </th>
            </tr>
          </thead>
          <tbody>
            {report.rows.map((r) => (
              <tr key={r.id} className="border-b border-line align-baseline">
                <th scope="row" className="py-4 pr-6 font-display text-xl font-semibold">
                  {r.note.concept}
                </th>
                <td className="py-4 pr-6">
                  <Link href={`/#${r.id}`} className="link">
                    {r.section}
                  </Link>
                </td>
                <td className="max-w-[44em] py-4 text-[0.95rem] text-mute">{r.note.how}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-12">
        <Link href="/" className="btn btn-line">
          {report.back}
        </Link>
      </p>
    </main>
  );
}
