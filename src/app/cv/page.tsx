import { Section, SectionHeader } from "@/components/sections/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { experiences, formations, personalInfo, skillCategories } from "@/lib/data";
import { Briefcase, Download, ExternalLink, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CV",
  description: "Téléchargez mon CV et consultez mon parcours professionnel complet.",
};

export default function CVPage() {
  return (
    <>
      {/* Hero with Download */}
      <Section className="bg-muted/30">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <Badge variant="secondary" className="mb-4">Curriculum Vitae</Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Mon CV
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Consultez mon parcours ou téléchargez mon CV au format PDF.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" variant="accent">
              <a href="/cv/CV_BadiceChaalane.pdf" download>
                <Download className="h-5 w-5" />
                Télécharger PDF
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/cv/CV_BadiceChaalane.pdf" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-5 w-5" />
                Ouvrir dans un nouvel onglet
              </a>
            </Button>
          </div>
        </div>
      </Section>

      {/* CV Content */}
      <Section>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold">{personalInfo.name}</h2>
                  <p className="text-accent font-medium">{personalInfo.title}</p>
                  <p className="text-muted-foreground">{personalInfo.subtitle}</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <a href={`mailto:${personalInfo.email}`} className="hover:text-foreground">
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`} className="hover:text-foreground">
                      {personalInfo.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {personalInfo.address}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Expériences */}
          <div className="mb-8">
            <SectionHeader title="Expériences professionnelles" />
            <div className="space-y-4">
              {experiences.map((exp) => (
                <Card key={exp.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-accent" />
                          {exp.title}
                        </CardTitle>
                        <CardDescription>{exp.company}</CardDescription>
                      </div>
                      <Badge variant="outline">{exp.period}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{exp.description}</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-accent">•</span>
                          {resp}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* Formation */}
          <div className="mb-8">
            <SectionHeader title="Formation" />
            <div className="space-y-4">
              {formations.map((formation) => (
                <Card key={formation.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-accent" />
                          {formation.title}
                        </CardTitle>
                        <CardDescription>{formation.subtitle}</CardDescription>
                      </div>
                      <Badge variant="outline">{formation.period}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-accent font-medium">{formation.institution}</p>
                    <p className="text-sm text-muted-foreground mt-1">{formation.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* Compétences */}
          <div className="mb-8">
            <SectionHeader title="Compétences" />
            <div className="grid gap-4 md:grid-cols-2">
              {skillCategories.map((category) => (
                <Card key={category.id}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1">
                      {category.skills.map((skill) => (
                        <Badge key={skill.name} variant="secondary" className="text-xs">
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Informations complémentaires */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Informations complémentaires</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium">Mobilité</p>
                <p className="text-sm text-muted-foreground">{personalInfo.permits}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Langues</p>
                <p className="text-sm text-muted-foreground">Français (natif), Anglais (courant), Espagnol (notions)</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-muted/30">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight">
            Prêt à collaborer ?
          </h2>
          <p className="mt-4 text-muted-foreground">
            N&apos;hésitez pas à me contacter pour discuter d&apos;opportunités
            ou pour en savoir plus sur mon parcours.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Button asChild variant="accent">
              <Link href="/contact">Me contacter</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="/cv/CV_BadiceChaalane.pdf" download>
                <Download className="h-4 w-4" />
                Télécharger le CV
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
