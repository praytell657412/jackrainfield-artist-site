import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="container py-16 animate-fade-in">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-start">
                <div className="flex-1 w-full md:w-auto flex justify-center md:justify-start">
                    <div className="relative w-full max-w-sm rounded-lg overflow-hidden bg-[var(--muted)]">
                        <Image
                            src="/jack_rainfield.jpg"
                            alt="Portrait of Jack Rainfield"
                            width={400}
                            height={400}
                            className="w-full h-auto object-cover"
                            priority
                        />
                    </div>
                </div>

                <div className="flex-1 space-y-6">
                    <h1 className="mb-6">About the Artist</h1>
                    <p>
                        Jack Rainfield is a contemporary artist based in Windsor, Connecticut. His work explores the intersection of chaos and order, using bold strokes and vibrant colors to convey complex emotions.
                    </p>
                    <p>
                        With over a decade of experience, Jack has exhibited his work in shows across the United States. Jack attended the University of Notre Dame where he studied Biology and subsequently obtained an MBA at San Diego State University.
                    </p>
                    <p>
                        &quot;I believe that art is not just about what you see, but what you feel. My goal is to create works that resonate on a deeper level, inviting the viewer to look inward.&quot;
                    </p>
                </div>
            </div>
        </main>
    );
}
