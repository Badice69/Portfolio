import { Section, SectionHeader } from "@/components/sections/Section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { skillCategories } from "@/lib/data";
import { Code, Cpu, Languages, Network } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compétences",
  description: "Mes compétences techniques en automatisme, protocoles industriels, développement logiciel et langues.",
};

const iconMap: Record<string, React.ElementType> = {
  Cpu: Cpu,
  Network: Network,
  Code: Code,
  Languages: Languages,
};

function SkillBar({ name, description, level }: { name: string; description: string; level: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-sm">{name}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-secondary">
        <div
          className="h-2 rounded-full bg-accent animate-progress"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

export default function CompetencesPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-muted/30">
        <div className="max-w-3xl">
          <Badge variant="secondary" className="mb-4">Compétences</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Mes compétences techniques
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Compétences acquises en formation BUT GEII, en alternance et à travers mes projets personnels.
          </p>
        </div>
      </Section>

      {/* Skills Grid */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon] || Cpu;
            return (
              <Card key={category.id} className="overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-accent/10 p-2">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <CardTitle>{category.title}</CardTitle>
                      <CardDescription>
                        {category.skills.length} compétences
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  {category.skills.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      description={skill.description}
                      level={skill.level}
                    />
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Technologies utilisées */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="Technologies utilisées"
          subtitle="Outils et environnements maîtrisés"
          centered
        />
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {[
            "PME/EBO",
            "Unity Pro",
            "ControlExpert",
            "TIA Portal",
            "Python",
            "Flask",
            "MySQL",
            "PHP",
            "JavaScript",
            "HTML/CSS",
            "Git",
            "VS Code",
            "Modbus",
            "OPC",
            "MQTT",
            "ESP32",
            "Chart.js",
          ].map((tech) => (
            <Badge key={tech} variant="outline" className="text-sm py-1.5 px-3">
              {tech}
            </Badge>
          ))}
        </div>
      </Section>

      {/* Certifications / Formations complémentaires */}
      <Section>
        <SectionHeader
          title="Formations complémentaires"
          subtitle="Apprentissages continus et certifications"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">BUT GEII</CardTitle>
              <CardDescription>IUT Lyon 1</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Parcours Automatisme & Informatique Industrielle.
                Formation théorique et pratique en électronique,
                automatisme et informatique.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Échange Québec</CardTitle>
              <CardDescription>Collège Lionel Groulx</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Immersion en entreprise avec projets IoT, développement
                embarqué ESP32 et pipeline 3D automatisé.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Autoformation</CardTitle>
              <CardDescription>Apprentissage continu</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Veille technologique, tutoriels en ligne, projets
                personnels pour maintenir et développer mes compétences.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">EcoStruxure PME</CardTitle>
              <CardDescription>Schneider Electric</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Formation individuelle sur Power Monitoring Expert : supervision
                énergétique, tableaux de bord, qualité de l&apos;énergie et rapports.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
