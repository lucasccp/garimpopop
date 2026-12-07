import { useForm, useWatch } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { landingConfig } from "@/config/landing";

const { announcement, hero, cta, meetPopinho } = landingConfig.copy;
const fields = [
  { name: "announcement", label: "Anúncio do topo", initial: announcement },
  { name: "heroHeadline", label: "Título principal", initial: hero.headlineLines.join(" ") },
  { name: "heroDescription", label: "Descrição principal", initial: hero.description, rows: 3 },
  { name: "heroCta", label: "Botão principal", initial: hero.cta },
  { name: "ctaHeader", label: "Botão do cabeçalho", initial: cta.header },
  { name: "popinhoTitle", label: "Título da apresentação do Popinho", initial: meetPopinho.title },
  {
    name: "popinhoDescription",
    label: "Descrição do Popinho",
    initial: meetPopinho.description,
    rows: 3,
  },
] as const;

export function CmsPageEditor() {
  const { register, control } = useForm<Record<(typeof fields)[number]["name"], string>>({
    defaultValues: Object.fromEntries(fields.map(({ name, initial }) => [name, initial])),
  });
  const preview = useWatch({ control });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl text-primary">Conteúdo da landing page</h1>
      <Card>
        <CardHeader>
          <CardTitle>Testar textos</CardTitle>
          <CardDescription>
            A prévia funciona no navegador e as edições se perdem ao sair desta tela. O salvamento
            de rascunhos e a publicação estão indisponíveis.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name} className="space-y-2">
              <Label htmlFor={field.name}>{field.label}</Label>
              {"rows" in field ? (
                <Textarea id={field.name} rows={field.rows} {...register(field.name)} />
              ) : (
                <Input id={field.name} {...register(field.name)} />
              )}
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Prévia dos textos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 break-words">
          <p className="text-sm text-muted-foreground">{preview.announcement}</p>
          <span className="text-sm font-semibold text-primary">{preview.ctaHeader}</span>
          <h2 className="text-2xl font-bold text-primary">{preview.heroHeadline}</h2>
          <p>{preview.heroDescription}</p>
          <span className="inline-block rounded-md bg-primary px-3 py-2 text-primary-foreground">
            {preview.heroCta}
          </span>
          <h2 className="text-xl font-bold text-primary">{preview.popinhoTitle}</h2>
          <p>{preview.popinhoDescription}</p>
        </CardContent>
      </Card>
    </div>
  );
}
