import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MascotJu } from "@/components/MascotJu";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-estudito-sky px-4 py-10">
      <div className="text-center">
        <MascotJu size={160} pose="study" className="mx-auto" />
        <h1 className="mt-4 font-display text-5xl font-bold text-primary">404</h1>
        <p className="mt-2 text-muted-foreground">
          Hmm, a Ju procurou e não achou essa página.
        </p>
        <Button asChild className="mt-6">
          <Link to="/">Voltar para a página inicial</Link>
        </Button>
      </div>
    </div>
  );
}
