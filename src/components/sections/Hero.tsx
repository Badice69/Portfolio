import { personalInfo } from "@/lib/data";
import { ArrowRight, Download, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-background">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f0a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-accent/20 blur-[100px]"></div>
      </div>

      <div className="container-custom py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-3xl text-center">
          {/* Status badge */}
          <div className="mb-8 inline-flex items-center rounded-full border border-border bg-background px-4 py-1.5 text-sm">
            <span className="mr-2 h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            Disponible pour une école d&apos;ingénieur en apprentissage
          </div>

          {/* Name */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {personalInfo.name}
          </h1>

          {/* Title */}
          <p className="mt-4 text-xl text-accent font-medium">
            {personalInfo.title}
          </p>

          {/* Subtitle */}
          <p className="mt-2 text-lg text-muted-foreground">
            {personalInfo.subtitle}
          </p>

          {/* Description */}
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Je travaille sur des projets de bout en bout : intégration terrain,
            paramétrage, tests, validation des données et mise en service. Je
            vise une école d&apos;ingénieur en apprentissage pour évoluer vers des
            fonctions d&apos;ingénierie en automatisme et supervision.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" variant="accent">
              <Link href="/contact">
                <Mail className="h-5 w-5" />
                Me contacter
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/cv/CV_BadiceChaalane.pdf" download>
                <Download className="h-5 w-5" />
                Télécharger CV
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link href="/projets">
                Voir mes projets
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Key points */}
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="text-2xl font-bold text-accent">GTB/EMS</div>
              <div className="text-sm text-muted-foreground">
                Supervision & Monitoring énergétique
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="text-2xl font-bold text-accent">IEC 61131-3</div>
              <div className="text-sm text-muted-foreground">
                Programmation automates (LD/ST/SFC)
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="text-2xl font-bold text-accent">Python</div>
              <div className="text-sm text-muted-foreground">
                Scripts, data & automatisation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
