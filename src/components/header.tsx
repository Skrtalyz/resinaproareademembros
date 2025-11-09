"use client";

import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export function Header() {
  const { logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <Button variant="ghost" onClick={logout} className="text-foreground hover:text-primary hover:bg-transparent">
          <LogOut className="mr-2 h-5 w-5 text-primary" />
          Sair
        </Button>
      </div>
    </header>
  );
}
