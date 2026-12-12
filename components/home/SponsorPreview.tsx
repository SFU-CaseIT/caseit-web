import NetworkDecoration from "@/components/NetworkDecoration";

const sponsorSlots = Array.from({ length: 8 }, (_, index) => index);

function PackageIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-10 w-14 shrink-0"
      fill="none"
      viewBox="20 14 62 48"
    >
      <path
        d="M74.5 17C76.433 17 78 18.567 78 20.5C78 22.433 76.433 24 74.5 24C73.3837 24 72.3899 23.477 71.749 22.6631L51.7715 37.4287L57.6162 43.5166C58.2474 42.6006 59.3035 42 60.5 42C62.433 42 64 43.567 64 45.5C64 47.433 62.433 49 60.5 49C59.1994 49 58.0653 48.2902 57.4619 47.2373L30.998 54.4541C30.9982 54.4694 31 54.4847 31 54.5C31 56.433 29.433 58 27.5 58C25.567 58 24 56.433 24 54.5C24 52.567 25.567 51 27.5 51C28.5455 51 29.4837 51.4587 30.125 52.1855L50.2627 37.3008L37.1143 23.6045C36.6311 23.8562 36.0825 24 35.5 24C33.567 24 32 22.433 32 20.5C32 18.567 33.567 17 35.5 17C37.433 17 39 18.567 39 20.5C39 21.4871 38.59 22.3774 37.9326 23.0137L51.0732 36.7012L71.2471 21.791C71.0883 21.3914 71 20.9561 71 20.5C71 18.567 72.567 17 74.5 17ZM30.6729 53.0234C30.7385 53.1643 30.7961 53.3097 30.8428 53.46L57.0928 46.3008C57.0326 46.0436 57 45.7756 57 45.5C57 45.144 57.0526 44.8002 57.1514 44.4766L50.9609 38.0283L30.6729 53.0234Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function SponsorPreview() {
  return (
    <section
      aria-labelledby="sponsor-preview-title"
      className="relative mt-24 min-h-[65.8125rem] w-full overflow-hidden bg-[#111111] py-16 text-white md:mt-32 md:pb-0 md:pt-[7.5rem]"
      data-header-theme="dark"
    >
      <NetworkDecoration
        graphics={[
          {
            crop: { x: 0, y: 0, width: 40, height: 75 },
            left: "75%",
            top: "-20vh",
            width: "100vw",
            rotation: -95,
            opacity: 0.85,
            loading: "lazy",
          },
        ]}
      />

      <div className="relative z-10 mx-auto w-[calc(100%-3rem)] max-w-[65.25rem]">
        <div className="max-w-[46rem]">
          <h2
            className="font-din text-5xl font-medium leading-tight"
            id="sponsor-preview-title"
          >
            Sponsor
          </h2>
          <p className="mt-12 font-dinText text-xl leading-[1.4]">
            Traditional recruiting casts a wide net across unverified resumes.
          </p>
          <p className="mt-4 font-dinText text-xl leading-[1.4]">
            Partnering with CaseIT connects you directly to 64 vetted
            undergraduate MIS talents through exclusive resume book access,
            dedicated networking sessions, and direct recruitment channels.
          </p>
          <button
            className="sponsor-package mt-10 inline-flex min-h-[4.625rem] w-full max-w-[23.4375rem] items-center gap-4 border border-transparent px-5 py-2 text-left font-dinText text-xl text-white focus-visible:outline-none"
            type="button"
          >
            <PackageIcon />
            Request sponsorship package
          </button>
        </div>

        <div className="mt-[6.5rem]">
          <h3 className="font-din text-3xl font-medium leading-none">
            Our trusted partners
          </h3>
          <div className="mt-10 grid aspect-[4.4] max-w-[65.25rem] grid-cols-4 grid-rows-2 gap-[clamp(0.75rem,2.84vw,1.875rem)]">
            {sponsorSlots.map((slot) => (
              <button
                aria-label={`Sponsor placeholder ${slot + 1}`}
                className="sponsor-card relative aspect-[2.3] self-center rounded-xl border border-transparent bg-[#252525] px-4 text-left transition-[background-color,border-color] duration-200 focus-visible:outline-none"
                key={slot}
                type="button"
              >
                <span className="sponsor-card-label text-lg font-medium text-white/35 transition-colors">
                  Sponsor
                </span>
                <svg
                  aria-hidden="true"
                  className="sponsor-card-arrow absolute right-4 top-4 h-4 w-4 -translate-x-1 translate-y-1 text-white opacity-0 transition-[opacity,transform] duration-200"
                  fill="none"
                  viewBox="0 0 16 16"
                >
                  <path d="M3 13 13 3m-7 0h7v7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
