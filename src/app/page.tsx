export default function Landing() {
  return (
    <div className="space-y-16">
      <section className="pt-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold tracking-widest text-rad-accent">
          RADSHRIMP
        </h1>
        <p className="mt-4 text-rad-dim text-sm tracking-wider">
          PIXEL-ART SUBMARINE ARCADE SHOOTER
        </p>
        <p className="mt-8 text-lg text-rad-text max-w-2xl mx-auto">
          Descend through irradiated depths. Blast mutant shrimp. Survive as long as you can.
          Climb the global leaderboard.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://apps.apple.com/app/radshrimp/id6771932649"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download on the App Store"
          >
            <img src="/app-store-badge.svg" alt="Download on the App Store" className="h-[40px] w-auto" />
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.wardrakes.radshrimp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get it on Google Play"
          >
            <img
              src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
              alt="Get it on Google Play"
              className="h-[60px] w-auto"
            />
          </a>
        </div>

        <video
          src="/gameplay.mp4"
          poster="/gameplay.jpg"
          width={960}
          height={540}
          autoPlay
          muted
          loop
          playsInline
          controls
          aria-label="RADSHRIMP gameplay"
          className="mt-12 w-full max-w-3xl h-auto mx-auto rounded-lg border border-rad-border"
        />
      </section>

      <section className="grid md:grid-cols-3 gap-6 pt-12 border-t border-rad-border">
        <Card title="Pixel-art arcade" body="Old-school sub-shooter. Tight controls, escalating chaos, no pay-to-win." />
        <Card title="Global leaderboard" body="Score and depth submitted to a public scoreboard. Claim your name." />
        <Card title="No ads. No tracking." body="Just the game. No advertisements, no analytics, no spyware." />
      </section>
    </div>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="p-6 rounded-lg bg-black/40 border border-rad-border">
      <h3 className="font-semibold mb-2 text-rad-accent">{title}</h3>
      <p className="text-rad-text text-sm">{body}</p>
    </div>
  );
}
