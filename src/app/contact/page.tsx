export default function ContactPage() {
    return (
        <main className="container py-16 animate-fade-in">
            <div className="max-w-2xl mx-auto text-center">
                <h1 className="mb-8">Get in Touch</h1>
                <p className="mb-12 text-lg text-[var(--muted-foreground)]">
                    For inquiries regarding available works, commissions, or exhibitions, please contact us.
                </p>

                <div className="space-y-4">
                    <a href="mailto:studio@jackrainfield.com" className="block text-2xl font-medium hover:text-[var(--muted-foreground)] transition-colors">
                        studio@jackrainfield.com
                    </a>
                    <p className="text-[var(--muted-foreground)]">
                        +1 (555) 123-4567
                    </p>

                    <div className="pt-8 flex justify-center gap-6">
                        <a href="#" className="underline underline-offset-4 hover:text-[var(--muted-foreground)]">Instagram</a>
                        <a href="#" className="underline underline-offset-4 hover:text-[var(--muted-foreground)]">Twitter</a>
                    </div>
                </div>
            </div>
        </main>
    );
}
