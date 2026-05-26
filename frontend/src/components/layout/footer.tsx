import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="font-bold text-lg">
              <span className="text-primary">Nest</span>Finder
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              AI-powered rental discovery. Find your perfect home faster.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/properties" className="hover:text-foreground">Properties</Link></li>
              <li><Link href="/ai-recommendations" className="hover:text-foreground">AI Recommendations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">For Owners</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/register" className="hover:text-foreground">List Property</Link></li>
              <li><Link href="/dashboard/owner" className="hover:text-foreground">Owner Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>help@nestfinder.com</li>
              <li>© {new Date().getFullYear()} NestFinder</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
