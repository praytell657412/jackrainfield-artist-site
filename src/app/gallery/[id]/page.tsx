import Image from "next/image";
import Link from "next/link";
import { artworks } from "@/data/artworks";
import { notFound } from "next/navigation";

// This is correct for Next.js 15+ where params is a Promise
export default async function ArtworkPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const artwork = artworks.find((a) => a.id === parseInt(id));

    if (!artwork) {
        notFound();
    }

    return (
        <main className="container py-12 animate-fade-in">
            <Link href="/gallery" className="inline-flex items-center text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-8 transition-colors">
                ← Back to Gallery
            </Link>

            <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Image Section */}
                <div className="relative aspect-[4/5] w-full bg-[var(--muted)]/20">
                    <Image
                        src={artwork.imageSrc}
                        alt={artwork.title}
                        fill
                        className="object-contain p-4"
                        priority
                    />
                </div>

                {/* Details Section */}
                <div className="space-y-8 sticky top-24">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-semibold mb-2">{artwork.title}</h1>
                        <p className="text-xl text-[var(--muted-foreground)]">{artwork.medium}, {artwork.year}</p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between border-b border-[var(--border)] py-2">
                            <span className="text-[var(--muted-foreground)]">Dimensions</span>
                            <span>{artwork.dimensions}</span>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-medium mb-2">About the Work</h3>
                        <p className="text-[var(--muted-foreground)] leading-relaxed">
                            {artwork.description}
                        </p>
                    </div>

                    <div className="flex justify-between items-center border-t border-[var(--border)] pt-6">
                        <span className="text-2xl font-semibold">{artwork.price}</span>
                    </div>

                    <a
                        href={`mailto:studio@jackrainfield.com?subject=Inquiry: ${artwork.title}`}
                        className="block w-full py-4 bg-[var(--foreground)] text-[var(--background)] text-center font-medium tracking-wide hover:opacity-90 transition-opacity"
                    >
                        Inquire to Purchase
                    </a>
                </div>
            </div>
        </main>
    );
}
