import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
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
import { Link as RouterLink } from "@tanstack/react-router";
import { ExternalLink, Link, Copy, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { createUtmLinkMutation } from "@/lib/admin/mutations.server";

const utmSchema = z.object({
  url: z.string().url("Informe uma URL válida."),
  utm_source: z.string().min(1, "Informe a origem (utm_source)."),
  utm_medium: z.string().min(1, "Informe o meio (utm_medium)."),
  utm_campaign: z.string().min(1, "Informe a campanha (utm_campaign)."),
  utm_term: z.string().optional(),
  utm_content: z.string().optional(),
});

export function UtmLinkManager() {
  const [saving, setSaving] = useState(false);
  const form = useForm<z.infer<typeof utmSchema>>({
    resolver: zodResolver(utmSchema),
    defaultValues: {
      url: "",
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_term: "",
      utm_content: "",
    },
  });

  const createUtmLink = createUtmLinkMutation.useMutation({
    onSuccess: () => {
      setSaving(false);
      toast.success("Link UTM registrado com sucesso.");
    },
    onError: () => {
      setSaving(false);
      toast.error("Não foi possível registrar o link UTM. Tente novamente.");
    },
  });

  function buildUrl(values: z.infer<typeof utmSchema>): string {
    const base = values.url.endsWith("?") || values.url.includes("?")
      ? values.url.replace(/\?+$/, "")
      : values.url;
    const separator = base.includes("?") ? "&" : "?";
    const params = new URLSearchParams();
    params.set("utm_source", values.utm_source);
    params.set("utm_medium", values.utm_medium);
    params.set("utm_campaign", values.utm_campaign);
    if (values.utm_term) params.set("utm_term", values.utm_term);
    if (values.utm_content) params.set("utm_content", values.utm_content);
    return `${base}${separator}${params.toString()}`;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-secondary">Marketing · Links UTM</p>
          <h1 className="text-3xl text-primary">Gerador de links UTM</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Gere links de acompanhamento para divulgação com parâmetros UTM.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Preencha os parâmetros</CardTitle>
          <CardDescription>
            A URL com os parâmetros UTM será gerada automaticamente à medida que você preenche os
            campos. Use para rastrear cliques nas campanhas de divulgação.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Form {...form}>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL de destino</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://seusite.com/pagina"
                        type="url"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="utm_source"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Origem (utm_source)</FormLabel>
                    <FormControl>
                      <Input placeholder="whatsapp" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="utm_medium"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Meio (utm_medium)</FormLabel>
                    <FormControl>
                      <Input placeholder="social" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="utm_campaign"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Campanha (utm_campaign)</FormLabel>
                    <FormControl>
                      <Input placeholder="divulgacao-grupo" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="utm_term"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Termo (utm_term)</FormLabel>
                    <FormControl>
                      <Input placeholder="oferta" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="utm_content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Conteúdo (utm_content)</FormLabel>
                    <FormControl>
                      <Input placeholder="banner-1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Form>
        </CardContent>
      </Card>

      {(() => {
        const values = form.getValues();
        if (!values.url || !values.utm_source || !values.utm_medium || !values.utm_campaign) {
          return (
            <Card>
              <CardContent className="p-6 text-center">
                <Link className="mx-auto mb-3 size-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Preencha a URL de destino e os campos obrigatórios para gerar o link.
                </p>
              </CardContent>
            </Card>
          );
        }

        const generatedUrl = buildUrl(values);
        return (
          <Card>
            <CardHeader>
              <CardTitle>Link gerado</CardTitle>
              <CardDescription>Copie e use este link em suas divulgações.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  readOnly
                  value={generatedUrl}
                  className="flex-1 h-11 rounded-md border border-input bg-input px-4 py-2 text-sm text-foreground"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    navigator.clipboard.writeText(generatedUrl);
                    toast.success("Link copiado para a área de transferência.");
                  }}
                  aria-label="Copiar link"
                >
                  <Copy className="size-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="size-3.5 text-emerald-foreground" />
                <span>
                  Parâmetros:{values.utm_term ? ` utm_term=${values.utm_term} ·` : ""}{" "}
                  {values.utm_content ? ` utm_content=${values.utm_content}` : ""}
                </span>
              </div>
              <a
                href={generatedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-md border border-primary bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                )}
              >
                <ExternalLink className="size-4" /> Abrir link de destino
              </a>
            </CardContent>
          </Card>
        );
      })()}
    </div>
  );
}
