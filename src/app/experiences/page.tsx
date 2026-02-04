import { Section, SectionHeader } from "@/components/sections/Section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { experiences } from "@/lib/data";
import { Briefcase, Calendar, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expériences",
  description: "Mon parcours professionnel : alternance en GTB/automatisme, stages et projets académiques.",
};

export default function ExperiencesPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-muted/30">
        <div className="max-w-3xl">
          <Badge variant="secondary" className="mb-4">Expériences</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Parcours professionnel
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Alternance, stages et projets académiques qui ont façonné mes compétences
            en automatisme, GTB et informatique industrielle.
          </p>
        </div>
      </Section>

      {/* Timeline */}
      <Section>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative md:pl-20">
                {/* Timeline dot */}
                <div className="absolute left-6 top-8 w-4 h-4 rounded-full bg-accent border-4 border-background hidden md:block" />

                <Card className="overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={index === 0 ? "accent" : "secondary"}>
                            {exp.type}
                          </Badge>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4 mr-1" />
                            {exp.period}
                          </div>
                        </div>
                        <CardTitle className="text-xl">{exp.title}</CardTitle>
                        <CardDescription className="text-base mt-1">
                          <Briefcase className="h-4 w-4 inline mr-1" />
                          {exp.company}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{exp.description}</p>

                    <div>
                      <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-accent" />
                        Responsabilités & Réalisations
                      </h4>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <span className="text-accent mt-1.5">•</span>
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <h4 className="font-medium text-sm mb-2">Technologies utilisées</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <Badge key={tech} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Résumé */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="En résumé"
          subtitle="Ce que mon parcours m'a apporté"
          centered
        />
        <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-accent">+1 an</CardTitle>
              <CardDescription>d&apos;expérience en alternance</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Intégration GTB, supervision et monitoring énergétique
              </p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-accent">3 mois</CardTitle>
              <CardDescription>de stage en automatisme</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Programmation automates et intégration supervision
              </p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-accent">5 mois</CardTitle>
              <CardDescription>d&apos;échange international</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Projets IoT, embarqué et gestion de projet
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
