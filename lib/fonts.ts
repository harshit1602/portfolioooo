import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

/* next/font downloads these at build time and serves them from this site. */

export const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--nf-display",
});

/* Upright for the big name and the numbers in the hero, italic for accents. */
export const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--nf-serif",
});

export const sans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--nf-sans",
});

export const mono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--nf-mono",
  preload: false,
});
