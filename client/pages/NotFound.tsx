import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Orbs } from "@/components/site/Orbs";

const NotFound = () => {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center">
      <Orbs className="-z-10 opacity-60" />
      <div className="text-center">
        <p className="overline-tech">Error 404</p>
        <h1 className="mt-4 font-heading text-5xl font-bold tracking-tighter md:text-6xl">
          Signal lost
        </h1>
        <p className="mt-4 text-muted-foreground">
          This page drifted out of orbit. Let&apos;s get you back.
        </p>
        <Link to="/" data-testid="notfound-link-home" className="mt-8 inline-block">
          <Button
            size="lg"
            className="bg-gradient-to-r from-brand to-brand2 text-[#07090E] shadow-lg shadow-brand/25"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Return home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
