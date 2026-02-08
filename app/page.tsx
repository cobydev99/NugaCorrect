import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-red-50 to-orange-50 font-[family-name:var(--font-geist-sans)]">
      {/* Decorative background circles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-red-200/20 blur-3xl" />
        <div className="absolute -bottom-16 right-1/4 h-56 w-56 rounded-full bg-amber-200/25 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen max-w-md flex-col items-center px-6 py-12">
        {/* Logo */}
        <div className="animate-[fadeInDown_0.6s_ease-out] mt-8">
          <div className="relative h-28 w-28 overflow-hidden rounded-full shadow-lg shadow-orange-200/50 ring-4 ring-white/60">
            <Image
              src="/logo.png"
              alt="누가맞아 로고"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="animate-[fadeInUp_0.6s_ease-out_0.15s_both] mt-8 text-5xl font-extrabold tracking-tight text-gray-800">
          누가맞아
        </h1>

        {/* Subtitle */}
        <p className="animate-[fadeInUp_0.6s_ease-out_0.3s_both] mt-3 text-center text-lg font-medium text-gray-600">
          커플 싸움, AI가 솔직하게 판정해줌
        </p>

        {/* Tagline */}
        <p className="animate-[fadeInUp_0.6s_ease-out_0.45s_both] mt-2 text-center text-sm text-gray-400">
          가볍게 물어보고, 시원하게 해결하자!
        </p>

        {/* CTA Button */}
        <div className="animate-[fadeInUp_0.8s_ease-out_0.6s_both] mt-10 w-full">
          <Link
            href="/judge"
            className="block w-full rounded-2xl bg-orange-500 px-8 py-4 text-center text-lg font-bold text-white shadow-lg shadow-orange-300/40 transition-all duration-300 hover:bg-orange-600 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
          >
            시작하기
          </Link>
        </div>

        {/* Example Preview Card */}
        <div className="animate-[fadeInUp_0.8s_ease-out_0.8s_both] mt-14 w-full">
          <p className="mb-3 text-center text-xs font-semibold tracking-wide text-gray-400 uppercase">
            이런 판정이 나와요
          </p>
          <div className="rounded-2xl border border-orange-100 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
            <div className="mb-3 flex items-start gap-3">
              <span className="shrink-0 rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold text-red-500">
                Q
              </span>
              <p className="text-sm leading-relaxed text-gray-600">
                &ldquo;남자친구가 약속 시간에 30분 늦었는데, 미안하다고만 하고 이유를 안 말해요&rdquo;
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 rounded-full bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-500">
                AI
              </span>
              <div className="text-sm leading-relaxed text-gray-700">
                <p className="font-semibold text-orange-600">
                  판정: 여자친구 손 들어줌
                </p>
                <p className="mt-1 text-gray-500">
                  30분 늦은 건 확실히 잘못이고, 이유 설명은 기본 매너죠...
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="animate-[fadeInUp_0.6s_ease-out_1s_both] mt-auto pt-12 pb-6 text-center text-xs text-gray-300">
          재미로만 봐주세요 &middot; 진짜 싸움은 대화로!
        </footer>
      </main>
    </div>
  );
}
