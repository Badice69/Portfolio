import { Section } from "@/components/sections/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { projects } from "@/lib/data";
import { ArrowRight, Calendar, Folder, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projets",
  description: "Mes projets académiques et personnels en automatisme, développement web et informatique industrielle.",
};

export default function ProjetsPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-muted/30">
        <div className="max-w-3xl">
          <Badge variant="secondary" className="mb-4">Projets</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Mes réalisations
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Projets académiques et personnels démontrant mes compétences
            en développement, automatisme et informatique industrielle.
          </p>
        </div>
      </Section>

      {/* Projects Grid */}
      <Section>
        <div className="grid gap-8">
          {projects.map((project) => (
            <Card key={project.slug} className="overflow-hidden">
              <div className="lg:flex">
                {/* Project image */}
                <div className="relative bg-gradient-to-br from-accent/20 to-accent/5 lg:w-80 h-48 lg:h-auto flex items-center justify-center">
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={`Aperçu du projet ${project.title}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 320px"
                    />
                  ) : (
                    <Folder className="h-16 w-16 text-accent/50" />
                  )}
                </div>

                <div className="flex-1">
                  <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">{project.context}</Badge>
                          {project.featured && (
                            <Badge variant="accent">Featured</Badge>
                          )}
                        </div>
                        <CardTitle className="text-2xl">{project.title}</CardTitle>
                        <CardDescription className="text-base mt-1">
                          {project.subtitle}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{project.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {project.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {project.team}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Button asChild>
                      <Link href={`/projets/${project.slug}`}>
                        Voir le détail du projet
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Note about projects */}
      <Section className="bg-muted/30">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight">
            D&apos;autres projets à venir
          </h2>
          <p className="mt-4 text-muted-foreground">
            Je travaille régulièrement sur de nouveaux projets, que ce soit
            en entreprise ou à titre personnel. N&apos;hésitez pas à revenir
            consulter cette page ou à me contacter pour en savoir plus.
          </p>
          <Button asChild className="mt-6" variant="outline">
            <Link href="/contact">Me contacter</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
