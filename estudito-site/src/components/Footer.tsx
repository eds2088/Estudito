import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/40">
      <div className="container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo size="md" />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Cada criança no seu ritmo, a família ao lado.
          </p>
          <p className="mt-1 max-w-xs text-xs italic text-muted-foreground">
            Cada niño a su ritmo, la familia al lado.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Produto</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/precos" className="hover:text-foreground">Preços</Link></li>
            <li><a href="/#como-funciona" className="hover:text-foreground">Como funciona</a></li>
            <li><a href="/#para-pais" className="hover:text-foreground">Para pais</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Empresa</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="mailto:contato@estudito.com.br" className="hover:text-foreground">Contato</a></li>
            <li><a href="/#privacidade" className="hover:text-foreground">Privacidade & LGPD</a></li>
            <li><a href="/#termos" className="hover:text-foreground">Termos de uso</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Estudito. Feito em São Paulo, Brasil.</p>
          <p>Plataforma educacional para famílias.</p>
        </div>
      </div>
    </footer>
  );
}
