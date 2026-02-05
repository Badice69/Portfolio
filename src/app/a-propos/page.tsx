import { Section, SectionHeader } from "@/components/sections/Section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formations, formationsComplementaires, personalInfo } from "@/lib/data";
import { GraduationCap, MapPin, Target, User } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez mon parcours, mes motivations et mes objectifs professionnels.",
};

export default function AProposPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-muted/30">
        <div className="max-w-3xl">
          <Badge variant="secondary" className="mb-4">À propos</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {personalInfo.name}
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            {personalInfo.title}
          </p>
        </div>
      </Section>

      {/* Présentation */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              title="Qui suis-je ?"
              subtitle="Mon parcours et mes aspirations"
            />
            <div className="prose prose-gray dark:prose-invert max-w-none space-y-4">
              <p>
                Étudiant en 3e année de BUT GEII (Génie Électrique et Informatique Industrielle)
                à l&apos;IUT Lyon 1, je suis actuellement en alternance chez ABC Automation
                en tant qu&apos;intégrateur GTB.
              </p>
              <p>
                Je travaille sur des projets de bout en bout : intégration terrain,
                paramétrage, tests, validation des données et mise en service. Cette
                expérience me permet de développer une vision complète des systèmes
                de supervision et de monitoring énergétique.
              </p>
              <p>
                Passionné par l&apos;automatisme industriel et l&apos;informatique, je cherche
                à combiner ces deux domaines pour créer des solutions innovantes
                et efficaces. Mon objectif est d&apos;intégrer une école d&apos;ingénieur
                en apprentissage pour évoluer vers des fonctions d&apos;ingénierie
                en automatisme et supervision.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-2">
                    <User className="h-5 w-5 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Profil</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <span>{personalInfo.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Mobilité :</span>
                  <span>{personalInfo.permits}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-2">
                    <Target className="h-5 w-5 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Objectif</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Intégrer une école d&apos;ingénieur en apprentissage pour évoluer
                  vers des fonctions d&apos;ingénierie en automatisme et supervision
                  industrielle.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      {/* Formation */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="Formation"
          subtitle="Mon parcours académique"
        />
        <div className="space-y-6">
          {formations.map((formation) => (
            <Card key={formation.id} className="overflow-hidden">
              <div className="md:flex">
                <div className="bg-accent/10 p-6 md:w-48 flex flex-col justify-center items-center text-center">
                  <GraduationCap className="h-10 w-10 text-accent mb-2" />
                  <p className="text-sm text-muted-foreground">{formation.period}</p>
                </div>
                <div className="flex-1 p-6">
                  <CardHeader className="p-0 pb-3">
                    <CardTitle>{formation.title}</CardTitle>
                    <CardDescription className="text-base">{formation.subtitle}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-sm text-accent font-medium mb-2">
                      {formation.institution}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formation.description}
                    </p>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Formations complémentaires */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold mb-6">Formations complémentaires</h3>
          <div className="space-y-4">
            {formationsComplementaires.map((formation) => (
              <Card key={formation.id}>
                <div className="md:flex">
                  <div className="bg-accent/5 p-4 md:w-40 flex flex-col justify-center items-center text-center">
                    <p className="text-sm font-medium text-accent">{formation.period}</p>
                  </div>
                  <div className="flex-1 p-4">
                    <CardHeader className="p-0 pb-2">
                      <CardTitle className="text-base">{formation.title}</CardTitle>
                      <CardDescription>{formation.subtitle}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <p className="text-sm text-accent font-medium mb-1">
                        {formation.institution}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formation.description}
                      </p>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Valeurs */}
      <Section>
        <SectionHeader
          title="Mes valeurs"
          subtitle="Ce qui guide mon travail au quotidien"
          centered
        />
        <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">Rigueur</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Attention aux détails et méthodologie dans chaque projet,
                de l&apos;analyse à la mise en service.
              </p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">Curiosité</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Toujours à la recherche de nouvelles technologies et
                méthodes pour améliorer mes compétences.
              </p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">Collaboration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Travail en équipe et communication efficace avec les
                différents intervenants d&apos;un projet.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
