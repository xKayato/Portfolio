import { Link } from "react-router-dom";
import { TechButton } from "@/components/TechButton";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-primary mb-2">
        ERREUR 404
      </p>
      <h1 className="font-mono text-5xl font-bold text-foreground mb-3">
        Page introuvable
      </h1>
      <p className="text-sm text-muted-foreground max-w-md mb-6">
        La ressource demandée n&apos;existe pas ou a été déplacée.
      </p>
      <Link to="/">
        <TechButton>
          <ArrowLeft className="mr-2 h-4 w-4" strokeWidth={2} />
          Retour à l&apos;accueil
        </TechButton>
      </Link>
    </div>
  );
};

export default NotFound;
