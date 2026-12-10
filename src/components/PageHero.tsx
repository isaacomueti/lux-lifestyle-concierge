const PageHero = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <div className="h-[44vh] min-h-[300px] bg-ink-mid flex items-end px-8 md:px-16 pb-[60px] relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-[#26231d] to-[#1c1a17] opacity-[0.97]" />
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg,transparent,transparent 59px,rgba(184,146,58,0.04) 59px,rgba(184,146,58,0.04) 60px),repeating-linear-gradient(90deg,transparent,transparent 59px,rgba(184,146,58,0.04) 59px,rgba(184,146,58,0.04) 60px)",
      }}
    />
    <div className="relative z-10">
      <p className="eyebrow text-white [&::before]:bg-white">
        {eyebrow}
      </p>
      <h1 className="text-[clamp(42px,5.5vw,72px)] text-white leading-[1.04]">{title}</h1>
    </div>
  </div>
);

export default PageHero;
