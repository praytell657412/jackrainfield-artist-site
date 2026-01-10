import Link from "next/link";
import ArtCard from "@/components/ArtCard";

// Using the generated artifacts path - in a real app these would be in /public/images
// I will assuming the images are moved to public or I can reference them from artifacts if I move them.
// For now, I will assume I will move them to public shortly.
// Update: I will reference them as local files for now, but in Next.js they need to be in public.
// I will move them in a separate step. For now, I will use placeholders or assume they exist in public.

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Meet the Artist */}
      <section className="bg-[var(--muted)]/10 py-24">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 w-full max-w-sm mx-auto">
              <div className="relative w-full rounded-lg overflow-hidden">
                <img
                  src="/jack_rainfield.jpg"
                  alt="Jack Rainfield"
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
            <div className="flex-1 space-y-6 text-center md:text-left">
              <h2 className="text-3xl font-semibold">Meet the Artist</h2>
              <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
                &quot;I believe that art is not just about what you see, but what you feel. My goal is to create works that resonate on a deeper level.&quot;
              </p>
              <Link href="/about" className="inline-block px-8 py-4 border border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-colors">
                Read Biography
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex-center flex-col text-center px-4 bg-[var(--muted)]/10">
        <p className="max-w-2xl mx-auto mb-10 text-lg animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Explore the collection of Jack Rainfield, where colors collide and emotions take form.
        </p>
        <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <Link
            href="/gallery"
            className="inline-block px-8 py-4 bg-[var(--foreground)] text-[var(--background)] font-medium tracking-wide hover:opacity-90 transition-opacity"
          >
            View Collection
          </Link>
        </div>
      </section>

      {/* Featured Works */}
      <section className="container py-24">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-semibold">Featured Works</h2>
          <Link href="/gallery" className="text-sm underline underline-offset-4">
            View All
          </Link>
        </div>

        <div className="grid-gallery">
          <ArtCard
            title="Azure Dreams"
            dimensions="24x36 in"
            imageSrc="/painting_1_straight.png"
            price="$1,200"
          />
          <ArtCard
            title="Silence in Ink"
            dimensions="18x24 in"
            imageSrc="/painting_2_straight.png"
            price="$850"
          />
          <div className="flex-center bg-[var(--muted)] aspect-[4/5] text-[var(--muted-foreground)]">
            <Link href="/gallery" className="text-lg hover:underline">
              Discover More
            </Link>
          </div>
        </div>
      </section>


    </main>
  );
}
