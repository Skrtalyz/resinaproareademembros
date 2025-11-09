"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gem, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type AuthFormMode = "login" | "signup";

interface AuthFormProps {
  mode: AuthFormMode;
}

export function AuthForm({ mode }: AuthFormProps) {
  const { login, signup } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    try {
      if (mode === "login") {
        login(email);
      } else {
        signup(email);
      }
    } catch (error) {
      toast({
        title: "Erro de autenticação",
        description: "Ocorreu um erro. Tente novamente.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  const title = mode === "login" ? "Acessar Plataforma" : "Criar Conta";
  const description = mode === "login" ? "Bem-vindo(a) de volta! Acesse sua conta." : "Comece sua jornada na arte em resina.";
  const buttonText = mode === "login" ? "Entrar" : "Cadastrar";
  const linkText = mode === "login" ? "Não tem uma conta? Cadastre-se" : "Já tem uma conta? Faça login";
  const linkHref = mode === "login" ? "/signup" : "/login";

  return (
    <Card className="w-full max-w-md border-primary/20 bg-card shadow-lg shadow-primary/5">
       <CardHeader className="text-center">
        <div className="mx-auto mb-4">
            <Gem className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="font-headline text-3xl text-primary">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-background"
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {buttonText}
          </Button>
        </form>
        <div className="mt-6 text-center text-sm">
          <Link href={linkHref} className="text-muted-foreground hover:text-primary transition-colors">
            {linkText}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
