import Link from "next/link";
import ArtCard from "@/components/ArtCard";
import { artworks } from "@/data/artworks";

export default function GalleryPage() {
    return (
        <main className="container py-12 animate-fade-in">
            <h1 className="mb-12 text-center">Collection</h1>
            <div className="grid-gallery">
                {artworks.map((art) => (
                    <Link key={art.id} href={`/gallery/${art.id}`} className="block">
                        <ArtCard
                            title={art.title}
                            dimensions={art.dimensions}
                            imageSrc={art.imageSrc}
                            price={art.price}
                        />
                    </Link>
                ))}
            </div>
        </main>
    );
}
