import Button from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden h-svh flex flex-col items-center justify-between pt-24 pb-12">
      <h1 className="text-size-display uppercase mix-blend-overlay">
        Saranya Shukla
      </h1>

      <div className="absolute inset-0 -z-1">
        <img
          src="/hero-background-image.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-2 w-full flex flex-col items-center sm:items-start justify-between h-2/5 px-6">
        <p className="self-end sm:text-muted-foreground max-w-100 text-center text-balance sm:text-xl sm:text-right">
          I build scalable Python backends and production-ready AI/ML systems
          that turn complex data into intelligent applications.
        </p>

        <Button className="max-md:hidden">Explore Work</Button>
      </div>

      <div
        className="absolute z-1 inset-0 flex items-end pointer-events-none"
        id="hero-image"
      >
        <img
          src="/hero-image.png"
          alt="Saranya's Image"
          className="w-full h-9/10 object-cover"
        />
      </div>
    </section>
  );
}
