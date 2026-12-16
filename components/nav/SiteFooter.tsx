import Link from "next/link";
import { report, site } from "@/content/content";

/** The page title and description from the doc's SEO section, plus the way to the marketing class report. */
export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid-12 gap-y-6 py-10 md:py-12">
        <p className="label col-span-12 md:col-span-4">{site.title}</p>
        <p className="col-span-12 max-w-[34em] text-[0.9375rem] text-mute md:col-span-5">{site.description}</p>
        <p className="col-span-12 md:col-span-3 md:text-right">
          <Link href="/report" className="link text-[0.9375rem]">
            {report.title}
          </Link>
        </p>
      </div>
    </footer>
  );
}
