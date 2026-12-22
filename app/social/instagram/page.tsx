import Link from "next/link";

export default function InstagramPlaceholderPage() {
  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-[#F8F3EA] px-6 text-center text-[#352520]">
      <div className="max-w-sm rounded-[28px] border border-[#C5A059]/45 bg-[#FAF4EB] p-8 shadow-[0_12px_32px_rgba(115,25,36,0.08)]">
        <p className="mb-2 font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.26em] text-[#8B6834] uppercase">
          Velvet Vows
        </p>
        <h1 className="mb-3 font-[family-name:var(--font-cinzel)] text-2xl text-[#731924]">
          Instagram
        </h1>
        <p className="mb-6 font-[family-name:var(--font-cormorant)] text-base leading-relaxed text-[#352520]/85">
          This social link is currently a demo placeholder.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-[#731924] px-6 py-2.5 font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.18em] text-[#FDFBF7] uppercase transition hover:bg-[#5C131C]"
        >
          Back to Invitation
        </Link>
      </div>
    </main>
  );
}
