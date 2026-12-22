const pillClass =
  'inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-black/10 bg-[#00e5ff] px-4 py-[0.45em] mx-[0.15em] mb-[0.45em] text-[14px] text-black no-underline transition-colors duration-200 hover:bg-black hover:text-[#00e5ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:min-h-0 sm:px-5 sm:text-[15px] sm:py-[0.3em]'

const BLURB =
  'Pi Studios builds agentic AI solutions for human-agent collaboration, where people and AI agents work together.'

export default function Hero() {
  return (
    <section
      className="relative z-[1] flex h-dvh flex-col justify-end overflow-hidden md:justify-center"
      style={{
        paddingLeft: 'max(1.25rem, env(safe-area-inset-left))',
        paddingRight: 'max(1.25rem, env(safe-area-inset-right))',
        paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))',
        paddingTop: 'max(5.5rem, calc(env(safe-area-inset-top) + 4rem))',
      }}
    >
      <h1 className="sr-only">Pi Studios</h1>
      <div className="relative z-10 w-full max-w-xl">
        <p
          className="mb-4 text-[#00e5ff] sm:mb-6"
          style={{
            fontSize: 'clamp(16px, 4.6vw, 26px)',
            lineHeight: 1.35,
            fontWeight: 400,
            textWrap: 'balance',
            textShadow: '0 1px 2px rgba(0,0,0,0.9), 0 0 14px rgba(0,0,0,0.65)',
          }}
        >
          {BLURB}
        </p>
        <div className="flex flex-wrap">
          <a href="mailto:info@pistudios.app" className={pillClass}>
            Contact
          </a>
        </div>
      </div>
    </section>
  )
}
