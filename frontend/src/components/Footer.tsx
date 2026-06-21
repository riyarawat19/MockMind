import { Sparkles, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg gradient-brand">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold">VerbaHire</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            AI-powered interview intelligence for candidates who want to win the
            offer.
          </p>
          <div className="mt-4 flex gap-3 text-muted-foreground">
            <a href="#" className="hover:text-foreground">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="hover:text-foreground">
              <Github className="h-4 w-4" />
            </a>
            <a href="#" className="hover:text-foreground">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
        {[
          {
            title: "Product",
            items: ["Features", "Pricing", "Changelog", "Roadmap"],
          },
          { title: "Company", items: ["About", "Blog", "Careers", "Contact"] },
          { title: "Legal", items: ["Privacy", "Terms", "Security", "DPA"] },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-sm font-semibold">{col.title}</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {col.items.map((i) => (
                <li key={i}>
                  <a href="#" className="hover:text-foreground">
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} VerbaHire. All rights reserved.
      </div>
    </footer>
  );
}
