import { Section } from "@/components/sections/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { personalInfo } from "@/lib/data";
import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez-moi pour discuter d'opportunités ou pour en savoir plus sur mon parcours.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-muted/30">
        <div className="max-w-3xl">
          <Badge variant="secondary" className="mb-4">Contact</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Entrons en contact
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Une question, une opportunité ou simplement envie d&apos;échanger ?
            N&apos;hésitez pas à me contacter.
          </p>
        </div>
      </Section>

      {/* Contact Cards */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Email Card */}
            <Card className="card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-3">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle>Email</CardTitle>
                    <CardDescription>Le moyen le plus direct</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-lg font-medium hover:text-accent transition-colors break-all"
                >
                  {personalInfo.email}
                </a>
                <p className="mt-2 text-sm text-muted-foreground">
                  Je réponds généralement sous 24-48h.
                </p>
                <Button asChild className="mt-4 w-full" variant="accent">
                  <a href={`mailto:${personalInfo.email}`}>
                    <Mail className="h-4 w-4" />
                    Envoyer un email
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Phone Card */}
            <Card className="card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-3">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle>Téléphone</CardTitle>
                    <CardDescription>Pour les urgences</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                  className="text-lg font-medium hover:text-accent transition-colors"
                >
                  {personalInfo.phone}
                </a>
                <p className="mt-2 text-sm text-muted-foreground">
                  Disponible en journée (9h-18h).
                </p>
                <Button asChild className="mt-4 w-full" variant="outline">
                  <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}>
                    <Phone className="h-4 w-4" />
                    Appeler
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* LinkedIn Card */}
            <Card className="card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-3">
                    <Linkedin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle>LinkedIn</CardTitle>
                    <CardDescription>Réseau professionnel</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Connectons-nous sur LinkedIn pour suivre mon actualité
                  professionnelle et échanger.
                </p>
                <Button asChild className="w-full" variant="outline">
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-4 w-4" />
                    Voir mon profil
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* GitHub Card */}
            <Card className="card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-3">
                    <Github className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle>GitHub</CardTitle>
                    <CardDescription>Mes projets open source</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Découvrez mes projets de code, contributions et
                  expérimentations techniques.
                </p>
                <Button asChild className="w-full" variant="outline">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" />
                    Voir mon GitHub
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Location */}
          <Card className="mt-6">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-accent/10 p-3">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle>Localisation</CardTitle>
                  <CardDescription>Région Auvergne-Rhône-Alpes</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {personalInfo.address}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {personalInfo.permits} - Mobile sur la région lyonnaise et au-delà.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Download CV CTA */}
      <Section className="bg-muted/30">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight">
            Besoin de mon CV ?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Téléchargez mon CV complet au format PDF pour avoir toutes mes
            informations à portée de main.
          </p>
          <Button asChild size="lg" className="mt-6" variant="accent">
            <a href="/cv/CV_BadiceChaalane.pdf" download>
              <Download className="h-5 w-5" />
              Télécharger mon CV
            </a>
          </Button>
        </div>
      </Section>

      {/* Note */}
      <Section>
        <Card className="max-w-2xl mx-auto bg-muted/30 border-dashed">
          <CardContent className="pt-6 text-center">
            <p className="text-sm text-muted-foreground">
              <strong>Note :</strong> Les liens LinkedIn et GitHub ci-dessus sont des
              placeholders. Pensez à les mettre à jour avec vos vrais profils dans
              le fichier <code className="bg-muted px-1 rounded">src/lib/data.ts</code>.
            </p>
          </CardContent>
        </Card>
      </Section>
    </>
  );
}
