import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function HomePage() {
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
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a>
            <a href="#brand-guidelines" className="hover:text-primary transition-colors">Brand</a>
          </nav>
          <Button variant="default" size="lg" className="hidden md:inline-flex">
            Subscribe
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative border-b-4 border-black bg-primary/10 px-6 py-24 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-64 h-64 border-4 border-black bg-accent rotate-12 opacity-20 -translate-x-8 -translate-y-8"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 border-4 border-black bg-secondary rotate-45 opacity-20 translate-x-8 translate-y-8"></div>

        <div className="mx-auto max-w-7xl text-center relative z-10">
          <Badge variant="secondary" className="mb-6 border-2 border-black px-4 py-2 text-sm font-bold">
            🎲 THE MONTHLY SURPRISE 🎁
          </Badge>

          <h1 className="heading text-6xl md:text-8xl font-black mb-6 leading-tight" data-text="UNCERTAINTY BOX">
            <span className="glitch block" data-text="UNCERTAINTY BOX">UNCERTAINTY BOX</span>
          </h1>

          <p className="text-xl md:text-2xl font-medium max-w-3xl mx-auto mb-8 text-foreground/80">
            Embrace the unknown. A curated monthly box filled with random objects,
            creative challenges, and serendipitous experiences designed to break
            your routine and spark breakthroughs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button variant="default" size="lg" className="text-lg px-8 py-6 border-4">
              START MY JOURNEY
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-4">
              SEE WHAT'S INSIDE
            </Button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto text-center">
            <div className="border-4 border-black bg-white p-4">
              <div className="text-4xl font-black text-primary">5,000+</div>
              <div className="text-sm font-bold uppercase">Boxes Delivered</div>
            </div>
            <div className="border-4 border-black bg-white p-4">
              <div className="text-4xl font-black text-secondary">98%</div>
              <div className="text-sm font-bold uppercase">Would Recommend</div>
            </div>
            <div className="border-4 border-black bg-white p-4">
              <div className="text-4xl font-black text-accent">∞</div>
              <div className="text-sm font-bold uppercase">Possibilities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y-4 border-black bg-black text-white overflow-hidden py-4">
        <div className="marquee">
          <div className="marquee-content font-bold text-xl tracking-widest">
            RANDOM • CHAOS • CREATIVITY • MYSTERY • INNOVATION • SURPRISE • RANDOM • CHAOS • CREATIVITY • MYSTERY • INNOVATION • SURPRISE •
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-muted">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-2 border-black px-3 py-1 text-sm font-bold">
              WHAT YOU GET
            </Badge>
            <h2 className="heading text-5xl md:text-6xl font-black mb-4">
              More Than Just a Box
            </h2>
            <p className="text-lg max-w-2xl mx-auto text-foreground/70">
              Each Uncertainty Box is meticulously curated to deliver an experience that
              defies predictability and ignites your creative spark.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <Card className="border-4 border-black bg-white shadow-none hover:shadow-[4px_4px_0_0_#000] transition-all">
              <CardHeader className="border-b-4 border-black p-6">
                <div className="text-4xl mb-2">🎁</div>
                <CardTitle className="text-2xl font-black">Random Objects</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="font-medium">
                  Discover unusual artifacts, vintage finds, and everyday items
                  presented in a way that makes you see the world differently.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="border-4 border-black bg-white shadow-none hover:shadow-[4px_4px_0_0_#000] transition-all">
              <CardHeader className="border-b-4 border-black p-6">
                <div className="text-4xl mb-2">🧩</div>
                <CardTitle className="text-2xl font-black">Creative Challenges</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="font-medium">
                  Unlock your potential with weekly prompts, puzzles, and
                  constraints designed to push your creative boundaries.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="border-4 border-black bg-white shadow-none hover:shadow-[4px_4px_0_0_#000] transition-all">
              <CardHeader className="border-b-4 border-black p-6">
                <div className="text-4xl mb-2">🤝</div>
                <CardTitle className="text-2xl font-black">Serendipitous Connections</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="font-medium">
                  We pair you with intriguing strangers or local makers
                  for conversations and collaborations you'd never have found alone.
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="border-4 border-black bg-white shadow-none hover:shadow-[4px_4px_0_0_#000] transition-all">
              <CardHeader className="border-b-4 border-black p-6">
                <div className="text-4xl mb-2">🔬</div>
                <CardTitle className="text-2xl font-black">Science-Backed</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="font-medium">
                  Our algorithm blends behavioral science with chaos theory to
                  maximize the probability of genuine, meaningful surprise.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-background border-y-4 border-black">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 border-2 border-black px-3 py-1 text-sm font-bold">
              SIMPLE AS THAT
            </Badge>
            <h2 className="heading text-5xl md:text-6xl font-black mb-4">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="heading text-7xl font-black text-primary mb-4">1</div>
              <h3 className="text-2xl font-bold mb-2">Pick a Plan</h3>
              <p className="text-lg font-medium">
                Choose monthly, quarterly, or annual. All plans include free shipping and our happiness guarantee.
              </p>
            </div>
            <div className="text-center">
              <div className="heading text-7xl font-black text-secondary mb-4">2</div>
              <h3 className="text-2xl font-bold mb-2">Get Surprised</h3>
              <p className="text-lg font-medium">
                Every month, a new box arrives. No spoilers. No expectations. Just open it and see.
              </p>
            </div>
            <div className="text-center">
              <div className="heading text-7xl font-black text-accent mb-4">3</div>
              <h3 className="text-2xl font-bold mb-2">Embrace Chaos</h3>
              <p className="text-lg font-medium">
                Use the items and challenges to disrupt your patterns, spark ideas, and meet new people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-muted">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-2 border-black px-3 py-1 text-sm font-bold">
              DON'T TAKE OUR WORD
            </Badge>
            <h2 className="heading text-5xl md:text-6xl font-black mb-4">
              What Boxers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="border-4 border-black bg-white shadow-none flex flex-col">
              <CardHeader className="border-b-4 border-black p-6 flex-grow">
                <p className="italic text-lg font-medium">
                  "I haven't been this excited about opening a package since Christmas morning as a kid. It's like having a personal muse that shows up every month."
                </p>
              </CardHeader>
              <CardFooter className="p-6 border-t-4 border-black bg-muted/30">
                <div>
                  <div className="font-bold text-lg">Sarah K.</div>
                  <div className="text-sm font-bold uppercase text-foreground/60"> Graphic Designer, Portland</div>
                </div>
              </CardFooter>
            </Card>

            {/* Testimonial 2 */}
            <Card className="border-4 border-black bg-white shadow-none flex flex-col">
              <CardHeader className="border-b-4 border-black p-6 flex-grow">
                <p className="italic text-lg font-medium">
                  "The serendipitous connection feature introduced me to a ceramicist across the country. We're now collaborating on a project that wouldn't exist without Uncertainty Box."
                </p>
              </CardHeader>
              <CardFooter className="p-6 border-t-4 border-black bg-muted/30">
                <div>
                  <div className="font-bold text-lg">Mark T.</div>
                  <div className="text-sm font-bold uppercase text-foreground/60"> Startup Founder, Austin</div>
                </div>
              </CardFooter>
            </Card>

            {/* Testimonial 3 */}
            <Card className="border-4 border-black bg-white shadow-none flex flex-col">
              <CardHeader className="border-b-4 border-black p-6 flex-grow">
                <p className="italic text-lg font-medium">
                  "As someone who thrives on routine, this box has been a delightful disruption. I've started painting again, something I hadn't done in 15 years."
                </p>
              </CardHeader>
              <CardFooter className="p-6 border-t-4 border-black bg-muted/30">
                <div>
                  <div className="font-bold text-lg">Elena R.</div>
                  <div className="text-sm font-bold uppercase text-foreground/60"> Accountant, Chicago</div>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-primary border-y-4 border-black text-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-accent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-accent"></div>

        <div className="mx-auto max-w-4xl text-center">
          <h2 className="heading text-5xl md:text-6xl font-black mb-6">
            Ready for Uncertainty?
          </h2>
          <p className="text-xl md:text-2xl font-bold mb-12 max-w-2xl mx-auto">
            Join thousands of creators, makers, and curious minds who've turned randomness into their secret weapon.
          </p>

          <div className="max-w-md mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border-4 border-black bg-white text-black placeholder:text-black/50 font-bold text-lg h-14 px-6 focus-visible:ring-black"
              />
              <Button variant="default" size="lg" className="text-lg px-8 py-6 border-4 border-black bg-accent text-black hover:bg-accent/90 hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0_0_#000] font-bold shadow-[4px_4px_0_0_#000]">
                CLAIM YOUR SPOT
              </Button>
            </div>
            <p className="text-sm font-bold opacity-80">
              No spam. Cancel anytime. Happiness guarantee.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6 border-t-4 border-white">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 border-4 border-white bg-accent flex items-center justify-center">
              <span className="font-bold text-black">?</span>
            </div>
            <span className="heading text-2xl font-black tracking-tight">
              Uncertainty Box
            </span>
          </div>
          <div className="font-bold">
            © {new Date().getFullYear()} Uncertainty Box. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
