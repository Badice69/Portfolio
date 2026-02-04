import { Section, SectionHeader } from "@/components/sections/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  gestionParcProject,
  hologramme3DProject,
  detecteurBruitProject,
  distributeurProject,
  projects
} from "@/lib/data";

// Type pour les projets détaillés (certains champs sont optionnels)
type ProjectDetails = {
  slug: string;
  title: string;
  subtitle: string;
  context: { title: string; content: string };
  architecture: { title: string; mermaid: string };
  stack: { title: string; items: { category: string; technologies: string; justification: string }[] };
  difficulties: { title: string; items: { problem: string; solution: string }[] };
  results: { title: string; achievements: string[]; improvements: string[] };
  api?: { title: string; endpoints: { method: string; route: string; description: string }[] };
  database?: { title: string; tables: { name: string; description: string; fields: string }[] };
};

// Map des projets détaillés par slug
const projectDetailsMap: Record<string, ProjectDetails | null> = {
  "gestion-parc-materiel": gestionParcProject,
  "hologramme-3d": hologramme3DProject,
  "detecteur-bruit-bibliotheque": detecteurBruitProject,
  "distributeur-automatique": distributeurProject,
};
import { ArrowLeft, Calendar, CheckCircle, Code, Database, Lightbulb, Server, Users, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Projet non trouvé" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Récupérer les détails du projet s'ils existent
  const projectDetails = projectDetailsMap[slug] || null;

  return (
    <>
      {/* Hero */}
      <Section className="bg-muted/30">
        <Button asChild variant="ghost" className="mb-6 -ml-2">
          <Link href="/projets">
            <ArrowLeft className="h-4 w-4" />
            Retour aux projets
          </Link>
        </Button>

        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">{project.context}</Badge>
            {project.featured && <Badge variant="accent">Featured</Badge>}
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">{project.subtitle}</p>

          <div className="flex flex-wrap gap-4 mt-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {project.date}
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {project.team}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Section>

      {projectDetails ? (
        <>
          {/* Contexte & Objectif */}
          <Section>
            <SectionHeader
              title={projectDetails.context.title}
            />
            <Card>
              <CardContent className="pt-6">
                <div className="prose prose-gray dark:prose-invert max-w-none">
                  {projectDetails.context.content.split("\n\n").map((paragraph, i) => (
                    <p key={i} className="whitespace-pre-line">{paragraph}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Section>

          {/* Architecture */}
          <Section className="bg-muted/30">
            <SectionHeader title={projectDetails.architecture.title} />
            <Card>
              <CardContent className="pt-6">
                <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                  <pre className="text-xs sm:text-sm">
                    <code>{projectDetails.architecture.mermaid}</code>
                  </pre>
                </div>
                <p className="mt-4 text-sm text-muted-foreground text-center">
                  Diagramme d&apos;architecture de l&apos;application (format Mermaid)
                </p>
              </CardContent>
            </Card>
          </Section>

          {/* Stack & Choix techniques */}
          <Section>
            <SectionHeader title={projectDetails.stack.title} />
            <div className="grid gap-4 md:grid-cols-2">
              {projectDetails.stack.items.map((item) => (
                <Card key={item.category}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <Server className="h-5 w-5 text-accent" />
                      <CardTitle className="text-lg">{item.category}</CardTitle>
                    </div>
                    <CardDescription className="font-mono text-sm">
                      {item.technologies}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {item.justification}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Section>

          {/* Difficultés & Arbitrages */}
          <Section className="bg-muted/30">
            <SectionHeader title={projectDetails.difficulties.title} />
            <div className="space-y-4">
              {projectDetails.difficulties.items.map((item, index) => (
                <Card key={index}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-5 w-5 text-orange-500" />
                      <CardTitle className="text-lg">{item.problem}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{item.solution}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Section>

          {/* API REST - uniquement si le projet a une API */}
          {projectDetails.api && (
            <Section>
              <SectionHeader title={projectDetails.api.title} />
              <Card>
                <CardContent className="pt-6">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 px-2 font-medium">Méthode</th>
                          <th className="text-left py-2 px-2 font-medium">Route</th>
                          <th className="text-left py-2 px-2 font-medium">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectDetails.api.endpoints.map((endpoint, i) => (
                          <tr key={i} className="border-b last:border-0">
                            <td className="py-2 px-2">
                              <Badge
                                variant={
                                  endpoint.method === "GET"
                                    ? "secondary"
                                    : endpoint.method === "POST"
                                    ? "accent"
                                    : "outline"
                                }
                                className="font-mono text-xs"
                              >
                                {endpoint.method}
                              </Badge>
                            </td>
                            <td className="py-2 px-2 font-mono text-xs text-muted-foreground">
                              {endpoint.route}
                            </td>
                            <td className="py-2 px-2 text-muted-foreground">
                              {endpoint.description}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground text-center">
                    Extrait des 25+ endpoints de l&apos;API REST
                  </p>
                </CardContent>
              </Card>
            </Section>
          )}

          {/* Base de données - uniquement si le projet a une BDD */}
          {projectDetails.database && (
            <Section className="bg-muted/30">
              <SectionHeader title={projectDetails.database.title} />
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {projectDetails.database.tables.map((table) => (
                  <Card key={table.name}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2">
                        <Database className="h-5 w-5 text-accent" />
                        <CardTitle className="text-lg font-mono">{table.name}</CardTitle>
                      </div>
                      <CardDescription>{table.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs font-mono text-muted-foreground">
                        {table.fields}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </Section>
          )}

          {/* Résultats */}
          <Section>
            <SectionHeader title={projectDetails.results.title} />
            <div className="grid gap-8 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <CardTitle className="text-lg">Réalisations</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {projectDetails.results.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-green-500 mt-1">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-accent" />
                    <CardTitle className="text-lg">Améliorations possibles</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {projectDetails.results.improvements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-accent mt-1">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </Section>
        </>
      ) : (
        /* Fallback pour les projets sans données détaillées */
        <Section>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">
                Les détails de ce projet seront bientôt disponibles.
              </p>
              <Button asChild className="mt-4" variant="outline">
                <Link href="/contact">Me contacter pour en savoir plus</Link>
              </Button>
            </CardContent>
          </Card>
        </Section>
      )}

      <Separator />

      {/* CTA */}
      <Section>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight">
            Intéressé par ce projet ?
          </h2>
          <p className="mt-4 text-muted-foreground">
            N&apos;hésitez pas à me contacter si vous souhaitez en savoir plus
            sur ce projet ou discuter d&apos;opportunités.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Button asChild variant="accent">
              <Link href="/contact">Me contacter</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/projets">Voir les autres projets</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
