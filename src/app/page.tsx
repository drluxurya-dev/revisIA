import Link from "next/link";
import { ArrowRight, Book, Bot, Sparkles, Brain, Scan } from "lucide-react";

export default function Root() {
  return (
    <div className="min-h-dvh bg-background text-foreground font-sans selection:bg-foreground selection:text-background flex flex-col">
      
      {/* Navigation Initiale */}
      <nav className="flex items-center justify-between px-6 py-8 md:px-12 lg:px-24">
        <span className="font-serif text-2xl font-bold tracking-tighter">Revis<span className="font-light">IA</span></span>
        <div className="flex gap-6 items-center">
          <Link href="/login" className="text-sm font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
            Connexion
          </Link>
          <Link href="/signup" className="text-sm font-semibold uppercase tracking-widest bg-foreground text-background px-5 py-2 rounded-2xl hover:opacity-90 transition-opacity">
            Commencer
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20 md:py-32">
        <div className="max-w-5xl">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8 border-l border-foreground pl-4">Pensé pour la clarté</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tight text-foreground leading-[1.1] md:-ml-2">
            Le savoir, <br />
            sans le <span className="text-muted-foreground italic">bruit.</span>
          </h1>
          <p className="mt-8 md:mt-12 md:w-2/3 lg:w-1/2 font-sans text-lg md:text-xl leading-relaxed text-muted-foreground border-l border-border pl-6">
            L'apprentissage exige de la concentration. RevisIA est un espace de travail numérique 
            monochrome et minimaliste, assisté par une intelligence artificielle discrète.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              href="/app"
              className="group inline-flex items-center justify-between bg-foreground px-8 py-5 text-sm font-bold tracking-widest text-background uppercase hover:opacity-90 transition-opacity rounded-2xl w-full sm:w-auto"
            >
              Accéder à l'espace
              <ArrowRight className="ml-4 h-5 w-5 transform transition-transform group-hover:translate-x-2" />
            </Link>
          </div>
        </div>
      </header>

      {/* Features - Le Manifeste */}
      <section className="px-6 md:px-12 lg:px-24 py-24 bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight">Notre Philosophie</h2>
            <p className="mt-4 text-muted-foreground uppercase tracking-widest text-xs font-semibold">Les trois piliers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 lg:gap-24">
            
            <div className="flex flex-col gap-6 group">
              <div className="h-16 w-16 rounded-2xl border border-border bg-card flex items-center justify-center transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                <Brain className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium mb-3">La Méthode Socratique</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Notre IA ne donne jamais la réponse directement. Elle vous pose des questions, vous guide, et vous force à trouver la solution par vous-même.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6 group">
              <div className="h-16 w-16 rounded-2xl border border-border bg-card flex items-center justify-center transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                <Book className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium mb-3">Numérisation Absolue</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  La Bibliothèque permet de scanner vos notes manuscrites via reconnaissance optique de caractères (OCR) pour les intégrer à votre base de savoir.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6 group">
              <div className="h-16 w-16 rounded-2xl border border-border bg-card flex items-center justify-center transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                <Sparkles className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium mb-3">Monochromie</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  L'absence de couleur n'est pas un choix esthétique, c'est un choix cognitif. Moins de stimuli visuels équivaut à plus de concentration.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* OCR Callout */}
      <section className="px-6 md:px-12 lg:px-24 py-32">
        <div className="max-w-7xl mx-auto rounded-3xl border border-border bg-card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 md:p-20 flex flex-col justify-center">
              <Scan className="h-12 w-12 mb-8 text-muted-foreground" />
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-6">De l'encre <br/> aux pixels.</h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-lg">
                Prenez n'importe quel manuel scolaire. Prenez une photo. Notre intelligence s'occupe de retranscrire, résumer et créer un contexte interactif avec lequel le tuteur IA pourra travailler.
              </p>
              <Link
                href="/library"
                className="inline-flex items-center justify-center border border-border bg-transparent px-8 py-4 font-sans text-xs font-bold uppercase tracking-wider text-foreground hover:bg-muted transition-colors rounded-2xl w-fit"
              >
                Explorer la Bibliothèque
              </Link>
            </div>
            <div className="bg-muted min-h-[400px] border-l border-border flex items-center justify-center p-12">
               <div className="w-full max-w-sm aspect-[3/4] border border-border bg-background shadow-2xl relative flex flex-col translate-x-4 translate-y-4">
                  <div className="border-b border-border p-4 flex justify-between items-center bg-muted/50">
                    <span className="text-xs font-serif uppercase tracking-widest">Aperçu OCR</span>
                    <div className="h-2 w-2 rounded-full bg-foreground animate-pulse" />
                  </div>
                  <div className="p-6 font-serif text-sm text-foreground/80 leading-loose flex-1 overflow-hidden" style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, rgba(0,0,0,0.05) 31px, rgba(0,0,0,0.05) 32px)', lineHeight: '32px' }}>
                    Le théorème se démontre par l'absurde. Supposons...
                    <br/><br/>
                    <span className="bg-muted text-foreground px-1 mix-blend-multiply">Analyse sémantique en cours.</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border border-b-8 border-b-foreground px-6 md:px-12 lg:px-24 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <span className="font-serif text-xl tracking-tighter">Revis<span className="font-light">IA</span></span>
          <p className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">© {new Date().getFullYear()} — L'essentiel.</p>
        </div>
        <div className="flex gap-8 text-sm">
          <Link href="/login" className="text-muted-foreground hover:text-foreground transition-colors font-medium">Connexion</Link>
          <Link href="/signup" className="text-muted-foreground hover:text-foreground transition-colors font-medium">Inscription</Link>
          <Link href="/app" className="text-muted-foreground hover:text-foreground transition-colors font-medium">L'Application</Link>
        </div>
      </footer>
    </div>
  );
}
