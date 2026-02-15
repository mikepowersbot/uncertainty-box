import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function BrandGuidelinesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b-4 border-black bg-white px-6 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 border-4 border-black bg-accent flex items-center justify-center">
              <span className="font-bold text-black">?</span>
            </div>
            <span className="heading text-2xl font-black tracking-tight">
              Uncertainty Box
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 font-bold">
            <a href="/" className="hover:text-primary transition-colors">Home</a>
            <a href="#colors" className="hover:text-primary transition-colors">Colors</a>
            <a href="#typography" className="hover:text-primary transition-colors">Typography</a>
            <a href="#voice" className="hover:text-primary transition-colors">Voice</a>
          </nav>
          <Button variant="outline" size="sm" className="hidden md:inline-flex border-2 border-black">
            Back to Home
          </Button>
        </div>
      </header>

      <main className="py-16 px-6">
        <div className="mx-auto max-w-6xl space-y-24">

          {/* Brand Identity */}
          <section className="text-center border-b-4 border-black pb-12">
            <Badge variant="secondary" className="mb-4 border-2 border-black px-3 py-1 text-sm font-bold">
              BRAND IDENTITY
            </Badge>
            <h1 className="heading text-6xl md:text-7xl font-black mb-6">
              Uncertainty Box
            </h1>
            <p className="text-2xl md:text-3xl font-black text-primary mb-6">
              "Embrace the unknown."
            </p>
            <p className="text-lg max-w-3xl mx-auto font-medium">
              Uncertainty Box is a monthly subscription service that delivers curated
              physical objects, creative challenges, and serendipitous experiences
              designed to break routines, spark creativity, and introduce controlled
              randomness into your life. We cater to makers, thinkers, and curious
              minds who crave the unexpected.
            </p>
          </section>

          {/* Color Palette */}
          <section id="colors" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-1 bg-primary border-2 border-black"></div>
              <h2 className="heading text-4xl font-black">Color Palette</h2>
            </div>
            <p className="text-lg mb-8 max-w-2xl font-medium">
              Our palette is bold, high-contrast, and unforgettable. It reflects the
              energy of randomness and the excitement of the unknown. Use these colors
              consistently across all touchpoints.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {/* Magenta */}
              <div className="border-4 border-black group">
                <div className="h-40 bg-[#FF00FF]"></div>
                <div className="p-4 bg-white">
                  <div className="font-black text-lg">Magenta</div>
                  <div className="font-mono text-sm">#FF00FF</div>
                  <div className="text-xs font-bold mt-1">Primary</div>
                </div>
              </div>

              {/* Cyan */}
              <div className="border-4 border-black group">
                <div className="h-40 bg-[#00FFFF]"></div>
                <div className="p-4 bg-white">
                  <div className="font-black text-lg">Cyan</div>
                  <div className="font-mono text-sm">#00FFFF</div>
                  <div className="text-xs font-bold mt-1">Secondary</div>
                </div>
              </div>

              {/* Yellow */}
              <div className="border-4 border-black group">
                <div className="h-40 bg-[#FFFF00]"></div>
                <div className="p-4 bg-white">
                  <div className="font-black text-lg">Yellow</div>
                  <div className="font-mono text-sm">#FFFF00</div>
                  <div className="text-xs font-bold mt-1">Accent</div>
                </div>
              </div>

              {/* Black */}
              <div className="border-4 border-black group">
                <div className="h-40 bg-black"></div>
                <div className="p-4 bg-white">
                  <div className="font-black text-lg text-white bg-black px-2">Black</div>
                  <div className="font-mono text-sm">#000000</div>
                  <div className="text-xs font-bold mt-1">Borders / Text</div>
                </div>
              </div>

              {/* White */}
              <div className="border-4 border-black group">
                <div className="h-40 bg-white border-r-4 border-b-4"></div>
                <div className="p-4 bg-white">
                  <div className="font-black text-lg">White</div>
                  <div className="font-mono text-sm">#FFFFFF</div>
                  <div className="text-xs font-bold mt-1">Backgrounds</div>
                </div>
              </div>
            </div>
          </section>

          {/* Typography */}
          <section id="typography" className="scroll-mt-24 border-t-4 border-black pt-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-1 bg-secondary border-2 border-black"></div>
              <h2 className="heading text-4xl font-black">Typography</h2>
            </div>
            <p className="text-lg mb-8 max-w-2xl font-medium">
              We use two core typefaces: Space Grotesk for headings (bold, geometric, and
              playful) and Inter for body text (clean, highly legible). This combination
              creates a look that's both modern and approachable.
            </p>

            <div className="space-y-12">
              {/* Space Grotesk */}
              <div className="border-4 border-black p-8 bg-white">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-black">Space Grotesk</h3>
                  <span className="font-mono text-sm bg-muted px-2 py-1 border border-black">Display / Headings</span>
                </div>
                <div className="heading text-6xl md:text-7xl font-black mb-2">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                </div>
                <div className="text-2xl font-bold mb-6">
                  abcdefghijklmnopqrstuvwxyz
                </div>
                <div className="flex gap-8 text-sm font-bold uppercase">
                  <div>Light 300</div>
                  <div>Regular 400</div>
                  <div>Medium 500</div>
                  <div>Bold 700</div>
                  <div>Black 800</div>
                </div>
              </div>

              {/* Inter */}
              <div className="border-4 border-black p-8 bg-muted">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-black">Inter</h3>
                  <span className="font-mono text-sm bg-white px-2 py-1 border border-black">Body / UI</span>
                </div>
                <div className="text-3xl font-semibold mb-4">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                </div>
                <div className="text-xl mb-6">
                  abcdefghijklmnopqrstuvwxyz
                </div>
                <p className="max-w-2xl font-medium leading-relaxed">
                  The quick brown fox jumps over the lazy dog. Inter's high x-height
                  and open counters make it exceptionally readable at small sizes
                  and on screens. It's the workhorse of our interface, providing
                  clarity without sacrificing personality. Use weights 400 through 700
                  for optimal legibility.
                </p>
              </div>

              {/* Scale */}
              <div className="border-4 border-black p-8 bg-white">
                <h3 className="text-2xl font-black mb-8">Type Scale</h3>
                <div className="space-y-6 font-mono text-sm">
                  <div className="flex items-baseline gap-4">
                    <div className="w-24 font-bold text-foreground/60">Hero</div>
                    <div className="text-5xl font-black">4rem / 64px</div>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <div className="w-24 font-bold text-foreground/60">H1</div>
                    <div className="text-3xl font-black">2.25rem / 36px</div>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <div className="w-24 font-bold text-foreground/60">H2</div>
                    <div className="text-2xl font-black">1.5rem / 24px</div>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <div className="w-24 font-bold text-foreground/60">Body</div>
                    <div className="text-base font-semibold">1rem / 16px</div>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <div className="w-24 font-bold text-foreground/60">Caption</div>
                    <div className="text-sm font-medium">0.875rem / 14px</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Voice & Tone */}
          <section id="voice" className="scroll-mt-24 border-t-4 border-black pt-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-1 bg-accent border-2 border-black"></div>
              <h2 className="heading text-4xl font-black">Voice & Tone</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border-4 border-black p-8 bg-primary/10">
                <h3 className="text-2xl font-black mb-4">Voice</h3>
                <p className="font-medium mb-4">
                  Our voice is <strong>bold</strong>, <strong>playful</strong>, and
                  <strong> intellectual</strong> without being pretentious. We&#39;re the
                  friend who drags you to a weird museum exhibit and makes you laugh
                  while you learn something new.
                </p>
                <ul className="space-y-2 font-bold">
                  <li>✓ Confident, not arrogant</li>
                  <li>✓ Quirky, not frivolous</li>
                  <li>✓ Thought-provoking, not confusing</li>
                  <li>✓ Inclusive, never condescending</li>
                </ul>
              </div>

              <div className="border-4 border-black p-8 bg-secondary/10">
                <h3 className="text-2xl font-black mb-4">Tone</h3>
                <p className="font-medium mb-4">
                  Tone adapts to context but always remains authentic. In marketing,
                  we&#39;re <strong>exciting and mysterious</strong>. In support, we&#39;re
                  <strong>warm and resourceful</strong>. On social, we&#39;re
                  <strong>irreverent and curious</strong>.
                </p>
                <div className="bg-white border-2 border-black p-4 font-mono text-sm">
                  <div className="text-primary font-bold mb-1">"WTF is in the box?!"</div>
                  <div className="text-foreground/60">— Our headline tone</div>
                  <div className="mt-3 text-secondary font-bold mb-1">"Let’s get weird."</div>
                  <div className="text-foreground/60">— Our CTA button copy</div>
                </div>
              </div>
            </div>
          </section>

          {/* Usage Examples */}
          <section className="border-t-4 border-black pt-12 pb-16">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-1 bg-primary border-2 border-black"></div>
              <h2 className="heading text-4xl font-black">Component Examples</h2>
            </div>
            <p className="text-lg mb-8 font-medium">
              Our UI components follow the same neo-brutalist principles: sharp corners,
            thick black borders, and bold colors. Buttons should feel chunky and
            responsive, cards should refuse to be ignored.
            </p>

            <div className="flex flex-wrap gap-4 items-center border-4 border-black p-8 bg-muted">
              <Button variant="default" size="lg" className="border-4">Primary</Button>
              <Button variant="secondary" size="lg" className="border-4">Secondary</Button>
              <Button variant="outline" size="lg" className="border-4">Outline</Button>
              <Button variant="destructive" size="lg" className="border-4">Destructive</Button>
              <Button variant="ghost" size="lg" className="border-4">Ghost</Button>
            </div>
          </section>

          {/* Back Home */}
          <div className="text-center border-t-4 border-black pt-12">
            <Button variant="default" size="lg" asChild className="border-4 px-8 py-6 text-lg">
              <a href="/">← Back to Home</a>
            </Button>
          </div>

        </div>
      </main>

      {/* Footer simplified */}
      <footer className="bg-black text-white py-12 px-6 border-t-4 border-white mt-16">
        <div className="mx-auto max-w-7xl text-center font-bold">
          <div className="heading text-2xl font-black tracking-tight mb-4">
            Uncertainty Box
          </div>
          <div>© {new Date().getFullYear()} Uncertainty Box. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
