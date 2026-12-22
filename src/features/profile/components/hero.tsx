import Button from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden h-svh flex flex-col items-center justify-between py-12">
      <div className="absolute inset-0 -z-1">
        <img
          src="/hero-background-image.png"
          alt=""
          className="w-full h-full"
        />
      </div>

      <h1 className="text-size-display uppercase">Saranya Shukla</h1>

      <div className="w-full flex items-end h-2/5 px-6">
        <Button>Explore Work</Button>

        <div className="w-full h-full flex items-start justify-end">
          <p className="text-muted-foreground max-w-90 text-right text-balance">
            I build scalable Python backends and production-ready AI/ML systems
            that turn complex data into intelligent applications.
          </p>
        </div>
      </div>

      <div
        className="absolute inset-0 max-md:opacity-50 z-1 h-full pointer-events-none"
        id="hero-image"
      >
        <img
          src="/hero-image.png"
          alt="Saranya's Image"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
