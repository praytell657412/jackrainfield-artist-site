import Image from "next/image";
import Link from "next/link";

interface ArtCardProps {
    title: string;
    dimensions: string;
    imageSrc: string;
    price?: string;
    slug?: string;
}

export default function ArtCard({ title, dimensions, imageSrc, price }: ArtCardProps) {
    return (
        <div className="group relative overflow-hidden bg-[var(--muted)]/20 animate-fade-in">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
            </div>

            <div className="p-4">
                <h3 className="text-xl font-medium tracking-tight mb-1">{title}</h3>
                <div className="flex justify-between items-center text-sm text-[var(--muted-foreground)]">
                    <span>{dimensions}</span>
                </div>
                {price && <div className="mt-2 text-sm font-semibold">{price}</div>}
            </div>
        </div>
    );
}
