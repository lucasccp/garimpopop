import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FileText, Globe, Play, Save, Archive, Eye, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  saveLandingSettingsMutation,
  publishLandingSettingsMutation,
} from "@/lib/admin/mutations.functions";

const cmsSchema = z.object({
  announcement: z.string().trim().min(1, "Informe o texto do anúncio."),
  heroHeadline: z.string().trim().min(2, "Informe o headline principal."),
  heroDescription: z.string().trim().min(1, "Informe a descrição."),
  heroCta: z.string().trim().min(1, "Informe o texto do CTA."),
  ctaHeader: z.string().trim().min(1, "Informe o header do CTA."),
  meetPopinhoTitle: z.string().trim().min(2, "Informe o título da apresentação."),
  meetPopinhoDescription: z.string().trim().min(1, "Informe a descrição."),
});

type CmsStatus = "draft" | "published";

const defaultContent = {
  announcement: "Sua comunidade de compras inteligentes.",
  heroHeadline: "Boas escolhas. Melhores preços.",
  heroDescription:
    "Receba ofertas selecionadas, cupons de desconto e achadinhos diretamente no seu WhatsApp. O Popinho garimpa. Você economiza.",
  heroCta: "Entrar no grupo gratuito",
  ctaHeader: "Participar grátis",
  meetPopinhoTitle: "Prazer, eu sou o Popinho!",
  meetPopinhoDescription:
    "Sou o caçador de ofertas do Garimpo Pop. Minha missão é encontrar boas oportunidades para você comprar melhor e gastar menos. Deixa o garimpo comigo!",
};

export function CmsPageEditor() {
  const [status, setStatus] = useState<CmsStatus>("draft");
  const [saving, setSaving] = useState(false);
  const form = useForm<z.infer<typeof cmsSchema>>({
    resolver: zodResolver(cmsSchema),
    defaultValues: defaultContent,
  });

  const saveSettings = useMutation({
    mutationFn: (values: z.infer<typeof cmsSchema>) =>
      saveLandingSettingsMutation({ data: values }),
    onSuccess: () => {
      setStatus("draft");
      setSaving(false);
      toast.success("Rascunho salvo com sucesso.");
    },
    onError: () => {
      setSaving(false);
      toast.error("Não foi possível salvar o rascunho. Tente novamente.");
    },
  });

  const publishSettings = useMutation({
    mutationFn: (values: z.infer<typeof cmsSchema>) =>
      publishLandingSettingsMutation({ data: values }),
    onSuccess: () => {
      setStatus("published");
      setSaving(false);
      toast.success("Conteúdo publicado com sucesso.");
    },
    onError: () => {
      setSaving(false);
      toast.error("Não foi possível publicar. Tente novamente.");
    },
  });

  async function onSaveDraft(values: z.infer<typeof cmsSchema>) {
    setSaving(true);
    void saveSettings.mutate(values);
  }

  async function onPublish(values: z.infer<typeof cmsSchema>) {
    setSaving(true);
    void publishSettings.mutate(values);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-secondary">
            Personalização · CMS — Landing page
          </p>
          <h1 className="text-3xl text-primary">Editor de conteúdo da landing page</h1>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <Eye className="mr-2 size-4" /> Pré-visualizar
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Pré-visualização da landing page</SheetTitle>
            </SheetHeader>
            <div className="p-6 border border-border rounded-lg bg-background">
              <p className="text-sm text-muted-foreground mb-4">{form.getValues().announcement}</p>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {form.getValues().heroHeadline}
              </h2>
              <p className="text-muted-foreground mb-6">{form.getValues().heroDescription}</p>
              <Button variant="default" size="sm">
                {form.getValues().heroCta}
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex items-center gap-2">
        <Badge
          variant={status === "published" ? "default" : "secondary"}
          className="flex items-center gap-2"
        >
          <FileText className="size-4" /> {status === "published" ? "Publicado" : "Rascunho"}
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Editar conteúdo</CardTitle>
          <CardDescription>
            Altere os textos da landing page. Salve como rascunho ou publique quando estiver pronto.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={form.handleSubmit(onPublish)} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <Label>Anúncio do topo</Label>
                <Textarea {...form.register("announcement")} rows={2} className="min-h-[80px]" />
              </div>
              <div className="space-y-2">
                <Label>Headline hero</Label>
                <Input {...form.register("heroHeadline")} />
              </div>
              <div className="space-y-2">
                <Label>Descrição hero</Label>
                <Textarea {...form.register("heroDescription")} rows={3} />
              </div>
              <div className="space-y-2">
                <Label>CTA hero</Label>
                <Input {...form.register("heroCta")} />
              </div>
              <div className="space-y-2">
                <Label>Header CTA</Label>
                <Input {...form.register("ctaHeader")} />
              </div>
              <div className="space-y-2">
                <Label>Título Popinho</Label>
                <Input {...form.register("meetPopinhoTitle")} />
              </div>
              <div className="space-y-2">
                <Label>Descrição Popinho</Label>
                <Textarea {...form.register("meetPopinhoDescription")} rows={3} />
              </div>
            </div>
            <Separator />
            <CardFooter className="flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => onSaveDraft(form.getValues())}
                disabled={saving || saveSettings.isPending}
              >
                {saving || saveSettings.isPending ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <Save className="mr-2 size-4" />
                )}
                Salvar rascunho
              </Button>
              <Button type="submit" disabled={saving || publishSettings.isPending}>
                {saving || publishSettings.isPending ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <Globe className="mr-2 size-4" />
                )}
                Publicar
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status da publicação</CardTitle>
          <CardDescription>
            O conteúdo salvo como rascunho não é exibido publicamente. Apenas a versão publicada
            aparece para os visitantes.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 rounded-lg border border-border bg-muted/50">
              <div className="flex items-center gap-2 mb-1">
                <Play className="size-4" />
                <span className="text-xs font-medium text-muted-foreground">Modo atual</span>
              </div>
              <p className="text-sm font-medium">
                {status === "published" ? "Publicado" : "Rascunho"}
              </p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-muted/50">
              <div className="flex items-center gap-2 mb-1">
                <Archive className="size-4 text-muted-foreground" />
                <span className="text-xs font-medium text-muted-foreground">Última ação</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {status === "published" ? "Publicado em" : "Salvo como rascunho em"} agora
              </p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-muted/50">
              <div className="flex items-center gap-2 mb-1">
                <Eye className="size-4" />
                <span className="text-xs font-medium text-muted-foreground">Visibilidade</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {status === "published" ? "Público" : "Apenas administradores"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
