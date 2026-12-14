import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[680px] px-5 pb-36 pt-10 text-[13px] text-ink-muted sm:px-6">
      <p className="mb-3 text-[15px] leading-[1.55]">
        Himpunan ayat suci Al-Quran sebagai penawar dan pelindung dari segala
        kejahatan.
      </p>
      <p>
        <span className="font-bold text-ink">Quran Manzil</span>. Teks dan
        terjemahan dari Quran.com, bacaan oleh Mishary Rashid Alafasy.
      </p>
      <p className="mt-1">
        Dibangunkan oleh{" "}
        <Link
          href="https://fvtrx.com"
          className="font-semibold text-ink underline decoration-[color-mix(in_srgb,var(--ink)_30%,transparent)] underline-offset-[3px] hover:decoration-current"
        >
          @fvtrx
        </Link>
        .
      </p>
    </footer>
  );
}
