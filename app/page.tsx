import SimmonsLogo from "./components/SimmonsLogo";

export default function Home() {
  const naverMapHref = `https://map.naver.com/v5/search/${encodeURIComponent(
    "경기도 이천시 부발읍 부흥로 135 로지스벨리 2층"
  )}`;

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-3 row-start-2 items-center text-center">
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-.04em]">
          LIMTER
        </h1>
      </main>
      <footer className="row-start-3 flex flex-col items-center justify-center text-center gap-2">
        <div className="flex flex-col items-center gap-2">
          <SimmonsLogo size={60}  backgroundColor="white" logoColor="black" textColor="white" />
          <div className="font-medium tracking-[-.01em] text-sm">서이천 배송센터</div>
        </div>
        <address className="not-italic text-sm/6 text-foreground/80">
          <a
            className="hover:underline hover:underline-offset-4"
            href={naverMapHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            경기도 이천시 부발읍 부흥로 135 로지스벨리 2층
          </a>
        </address>
      </footer>
    </div>
  );
}
