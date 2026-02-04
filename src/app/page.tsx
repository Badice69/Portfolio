import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/sections/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { experiences, projects, skillCategories } from "@/lib/data";
import { ArrowRight, Briefcase, Code, Cpu, Network } from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Cpu: Cpu,
  Network: Network,
  Code: Code,
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Featured Skills Preview */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="Domaines d'expertise"
          subtitle="Compétences acquises en formation et en entreprise"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {skillCategories.slice(0, 3).map((category) => {
            const Icon = iconMap[category.icon] || Cpu;
            return (
              <Card key={category.id} className="card-hover">
                <CardHeader>
                  <div className="mb-2 w-fit rounded-lg bg-accent/10 p-2">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.slice(0, 4).map((skill) => (
                      <Badge key={skill.name} variant="secondary">
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/competences">
              Voir toutes mes compétences
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Latest Experience */}
      <Section>
        <SectionHeader
          title="Dernière expérience"
          subtitle="Mon parcours professionnel actuel"
        />
        {experiences.slice(0, 1).map((exp) => (
          <Card key={exp.id} className="overflow-hidden">
            <div className="md:flex">
              <div className="bg-accent/10 p-6 md:w-64 flex flex-col justify-center items-center text-center">
                <Briefcase className="h-12 w-12 text-accent mb-4" />
                <Badge variant="accent">{exp.type}</Badge>
                <p className="mt-2 text-sm text-muted-foreground">{exp.period}</p>
              </div>
              <div className="flex-1 p-6">
                <CardHeader className="p-0 pb-4">
                  <CardTitle>{exp.title}</CardTitle>
                  <CardDescription className="text-base">{exp.company}</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-muted-foreground mb-4">{exp.description}</p>
                  <div className="space-y-2">
                    <p className="font-medium text-sm">Responsabilités :</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/experiences">
              Voir toutes mes expériences
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="Projets"
          subtitle="Réalisations académiques et personnelles"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.slug} className="card-hover flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Badge variant="secondary">{project.context}</Badge>
                  {project.featured && (
                    <Badge variant="accent">Featured</Badge>
                  )}
                </div>
                <CardTitle className="mt-4">{project.title}</CardTitle>
                <CardDescription>{project.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground flex-1">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button asChild className="mt-4" variant="ghost">
                  <Link href={`/projets/${project.slug}`}>
                    Voir le projet
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/projets">
              Voir tous les projets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* CTA Section */}
      <Section>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Intéressé par mon profil ?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Je suis à la recherche d&apos;une école d&apos;ingénieur en apprentissage
            pour continuer à développer mes compétences en automatisme et supervision.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" variant="accent">
              <Link href="/contact">Me contacter</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/cv/CV_BadiceChaalane.pdf" download>
                Télécharger mon CV
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
