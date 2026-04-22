import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ParallaxImage({ src, alt, className = "", speed = 0.2 }: { src: string; alt: string; className?: string; speed?: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.img 
        style={{ y, scale: 1.1 }}
        src={src} 
        alt={alt}
        className="w-full h-full object-cover origin-center"
      />
    </div>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-background min-h-[100dvh] w-full text-foreground overflow-x-hidden selection:bg-primary/20">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent/30 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="/images/hero.png" 
            alt="Foggy forest at dawn" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background" />
        </motion.div>

        <div className="relative z-10 text-center flex flex-col items-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-normal tracking-tight text-foreground/90 mb-6 drop-shadow-sm"
          >
            Frank
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
            className="text-lg md:text-xl font-light tracking-widest uppercase text-foreground/70"
          >
            Quiet Wild Places
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-foreground/50"
        >
          <span className="text-xs tracking-widest uppercase writing-mode-vertical">Breathe</span>
          <div className="w-[1px] h-12 bg-foreground/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute inset-0 w-full h-full bg-foreground/50"
            />
          </div>
        </motion.div>
      </section>

      {/* Intro Philosophy */}
      <section className="py-32 md:py-48 px-6 md:px-12 max-w-3xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-2xl md:text-4xl font-serif leading-relaxed text-foreground/80">
            "The land speaks only when we are quiet enough to listen. Every photograph is a record of patience, a momentary alignment of light, fog, and stone."
          </h2>
        </FadeIn>
      </section>

      {/* The Forest Sequence */}
      <section className="py-24 px-4 md:px-8 w-full max-w-[1400px] mx-auto">
        <FadeIn className="mb-16 md:mb-32">
          <div className="flex items-center gap-6">
            <span className="text-sm tracking-widest uppercase text-muted-foreground">01</span>
            <div className="h-[1px] bg-border flex-1" />
            <h3 className="text-xl md:text-2xl font-serif text-foreground/80">The Deep Woods</h3>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          <div className="md:col-span-7">
            <FadeIn>
              <ParallaxImage 
                src="/images/forest-1.png" 
                alt="Old growth trees with moss" 
                className="aspect-[3/4] rounded-sm"
              />
            </FadeIn>
          </div>
          <div className="md:col-span-4 md:col-start-9 space-y-12">
            <FadeIn delay={0.2}>
              <p className="text-lg md:text-xl font-light leading-relaxed text-muted-foreground">
                In the old growth, time moves differently. A fallen cedar nurses the next generation over centuries.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <ParallaxImage 
                src="/images/detail-2.png" 
                alt="Weathered bark texture" 
                className="aspect-[4/3] rounded-sm"
              />
            </FadeIn>
          </div>
        </div>

        <div className="mt-16 md:mt-32 w-full">
          <FadeIn>
            <ParallaxImage 
              src="/images/forest-2.png" 
              alt="Sunbeams through misty trees" 
              className="aspect-video w-full rounded-sm"
            />
          </FadeIn>
        </div>
      </section>

      {/* The Stone Sequence */}
      <section className="py-24 md:py-32 px-4 md:px-8 w-full max-w-[1400px] mx-auto bg-card rounded-3xl my-12">
        <FadeIn className="mb-16 md:mb-32">
          <div className="flex items-center gap-6">
            <span className="text-sm tracking-widest uppercase text-muted-foreground">02</span>
            <div className="h-[1px] bg-border flex-1" />
            <h3 className="text-xl md:text-2xl font-serif text-foreground/80">Weathered Stone</h3>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          <div className="md:col-span-5 space-y-12 order-2 md:order-1">
            <FadeIn>
              <p className="text-lg md:text-xl font-light leading-relaxed text-muted-foreground">
                Granite and basalt, shaped by wind and ice. The bones of the earth revealed where the treeline ends.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <ParallaxImage 
                src="/images/mountain-2.png" 
                alt="Distant layered ridges in haze" 
                className="aspect-[3/4] rounded-sm"
              />
            </FadeIn>
          </div>
          <div className="md:col-span-7 order-1 md:order-2">
            <FadeIn>
              <ParallaxImage 
                src="/images/mountain-1.png" 
                alt="Moody rocky mountain peak" 
                className="aspect-square md:aspect-[4/5] rounded-sm"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* The Water Sequence */}
      <section className="py-24 px-4 md:px-8 w-full max-w-[1400px] mx-auto">
        <FadeIn className="mb-16 md:mb-32">
          <div className="flex items-center gap-6">
            <span className="text-sm tracking-widest uppercase text-muted-foreground">03</span>
            <div className="h-[1px] bg-border flex-1" />
            <h3 className="text-xl md:text-2xl font-serif text-foreground/80">Still Waters</h3>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          <FadeIn>
            <ParallaxImage 
              src="/images/water-2.png" 
              alt="Still lake reflecting sky" 
              className="aspect-[3/4] rounded-sm"
            />
          </FadeIn>
          <div className="flex flex-col justify-between pt-12 md:pt-32">
            <FadeIn>
              <p className="text-lg md:text-xl font-light leading-relaxed text-muted-foreground max-w-md">
                Water holds the memory of everything it touches. From the violent cascade to the mirror-still lake at dawn.
              </p>
            </FadeIn>
            <FadeIn delay={0.2} className="mt-16 md:mt-0">
              <ParallaxImage 
                src="/images/water-1.png" 
                alt="Slow river over smooth stones" 
                className="aspect-square md:aspect-[4/3] rounded-sm"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Intimate Details */}
      <section className="py-24 md:py-48 px-4 md:px-8 max-w-5xl mx-auto text-center">
        <FadeIn>
          <h3 className="text-3xl md:text-5xl font-serif text-foreground/90 mb-16">
            There are worlds within worlds if you look closely.
          </h3>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          <FadeIn>
            <ParallaxImage 
              src="/images/detail-1.png" 
              alt="Macro frost on leaf" 
              className="aspect-square rounded-sm"
            />
          </FadeIn>
          <FadeIn delay={0.2}>
            <ParallaxImage 
              src="/images/wildlife-1.png" 
              alt="Bird silhouette in morning light" 
              className="aspect-square rounded-sm"
            />
          </FadeIn>
        </div>
      </section>

      {/* Footer / Outro */}
      <footer className="pt-32 pb-16 px-6 text-center border-t border-border">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-serif text-foreground/80 mb-8">
            Frank
          </h2>
          <p className="text-muted-foreground font-light tracking-wide max-w-sm mx-auto mb-16">
            Available for editorial assignments and gallery exhibitions.
          </p>
          <a 
            href="mailto:contact@frankphotography.example" 
            className="inline-flex items-center gap-3 text-sm tracking-widest uppercase hover:text-accent transition-colors duration-500 pb-2 border-b border-border hover:border-accent"
          >
            Inquire
          </a>
        </FadeIn>
        <div className="mt-32 text-xs text-muted-foreground/50 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Frank Nature Photography
        </div>
      </footer>
    </main>
  );
}
