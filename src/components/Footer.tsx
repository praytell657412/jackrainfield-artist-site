export default function Footer() {
    return (
        <footer className="w-full py-12 border-t border-[var(--border)] mt-auto">
            <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-sm text-[var(--muted-foreground)]">
                    &copy; {new Date().getFullYear()} Jack Rainfield. All rights reserved.
                </div>

                <div className="flex gap-6">
                    <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Instagram</a>
                    <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Twitter</a>
                    <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Email</a>
                </div>
            </div>
        </footer>
    );
}
