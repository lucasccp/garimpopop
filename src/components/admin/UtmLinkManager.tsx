import { useForm, useWatch } from "react-hook-form";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ExternalLink, Link, Copy } from "lucide-react";
import { toast } from "sonner";
import { buildUtmUrl, utmSchema } from "@/lib/admin/utm";

export function UtmLinkManager() {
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

  const values = useWatch({ control: form.control });
  const generatedUrl = buildUtmUrl({
    url: values.url ?? "",
    utm_source: values.utm_source ?? "",
    utm_medium: values.utm_medium ?? "",
    utm_campaign: values.utm_campaign ?? "",
    utm_term: values.utm_term ?? "",
    utm_content: values.utm_content ?? "",
  });

  async function copyLink(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copiado para a área de transferência.");
    } catch {
      toast.error("Não foi possível copiar automaticamente. Selecione o link e copie.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-secondary">
            Marketing · Links UTM
          </p>
          <h1 className="text-3xl text-primary">Gerador de links UTM</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Gere links de divulgação no navegador. O gerador só mantém o link enquanto a página
          estiver aberta.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Preencha os parâmetros</CardTitle>
          <CardDescription>
            A URL com os parâmetros UTM será gerada automaticamente à medida que você preenche os
            campos.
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
                      <Input placeholder="https://seusite.com/pagina" type="url" {...field} />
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

      {generatedUrl ? (
        <Card>
          <CardHeader>
            <CardTitle>Link gerado</CardTitle>
            <CardDescription>
              Copie o link para guardá-lo ou usá-lo em suas divulgações.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <input
                readOnly
                aria-label="Link gerado"
                value={generatedUrl}
                className="min-w-0 flex-1 h-11 rounded-md border border-input bg-input px-4 py-2 text-sm text-foreground"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => void copyLink(generatedUrl)}
                aria-label="Copiar link"
              >
                <Copy className="size-4" />
              </Button>
            </div>
            <a
              href={generatedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <ExternalLink className="size-4" /> Abrir link de destino
            </a>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6 text-center">
            <Link className="mx-auto mb-3 size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Informe uma URL HTTP ou HTTPS sem credenciais, a origem, o meio e a campanha.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
