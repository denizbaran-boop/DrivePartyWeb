import Link from "next/link";

const LIVE = "#fa3b45";

// No automatic jump to the app: Safari shows an error when it is not
// installed. A chat's in-app browser (where universal links do not fire)
// gets the button instead.
export default function OpenInApp({ token }: { token: string | null }) {
  const appUrl = token ? `driveparty://live/${token}` : null;

  return (
    <main className="min-h-[100svh] flex items-center justify-center px-5 py-16 bg-[#080810] text-white">
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute left-1/2 top-[38%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{ background: "rgba(250, 59, 69, 0.16)" }}
        />
      </div>

      <div className="relative w-full max-w-sm rounded-[28px] border border-white/10 bg-white/[0.05] p-7 text-center backdrop-blur-xl">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full" style={{ background: "rgba(250, 59, 69, 0.14)" }}>
          <span className="relative flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none" style={{ background: LIVE }} />
            <span className="relative inline-flex h-4 w-4 rounded-full" style={{ background: LIVE }} />
          </span>
        </div>

        <p className="mb-2 text-[11px] font-extrabold tracking-[0.12em]" style={{ color: LIVE }}>
          CANLI PAYLAŞIM
        </p>
        <h1 className="mb-3 text-[26px] font-bold leading-tight tracking-tight">
          {token ? "Bir arkadaşın yolculuklarını seninle paylaşıyor" : "Bu link geçerli değil"}
        </h1>
        <p className="mb-7 text-[15px] leading-relaxed text-white/60">
          {token
            ? "Kabul ettiğinde, yola çıktığı an aracını Drive Party haritanda canlı görürsün: anlık hız, iz ve yolculuk bilgileri."
            : "Linki gönderen arkadaşından yenisini isteyebilirsin."}
        </p>

        {appUrl && (
          <a
            href={appUrl}
            className="mb-3 flex min-h-[50px] w-full items-center justify-center rounded-2xl text-[16px] font-semibold text-white transition active:scale-[0.98] active:opacity-90"
            style={{ background: LIVE }}
          >
            Drive Party&apos;de aç
          </a>
        )}

        <p className="text-[13px] leading-relaxed text-white/45">
          {token ? "Açılmıyorsa Drive Party henüz telefonunda yüklü değil. Yakında App Store'da. " : "Drive Party yakında App Store'da. "}
          <Link href="/#waitlist" className="font-semibold text-white/80 underline-offset-4 hover:underline">
            Haber al
          </Link>
        </p>
      </div>
    </main>
  );
}
