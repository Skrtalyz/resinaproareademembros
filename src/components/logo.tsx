import Link from "next/link";
import { Gem } from "lucide-react";

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 text-foreground transition-colors hover:text-primary">
      <Gem className="h-7 w-7 text-primary" />
      <span className="font-headline text-2xl tracking-wider">
        Arte em Resina Profissional
      </span>
    </Link>
  );
}
