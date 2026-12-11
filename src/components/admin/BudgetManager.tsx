import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createCampaignMutation } from "@/lib/admin/mutations.functions";

const campaignSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome da campanha."),
  platform: z.string().trim().min(1, "Informe a plataforma."),
  objective: z.string().optional(),
  budget: z.number().nonnegative("O orçamento não pode ser negativo."),
  actual_spend: z.number().nonnegative("O gasto não pode ser negativo."),
  start_date: z.string().min(1, "Informe a data de início."),
  end_date: z.string().optional().nullable(),
  status: z.enum(["draft", "active", "paused", "completed", "archived"]),
  utm_campaign: z.string().optional(),
});

export function BudgetManager() {
  const [saving, setSaving] = useState(false);
  const form = useForm<z.infer<typeof campaignSchema>>({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      name: "",
      platform: "",
      objective: "",
      budget: 0,
      actual_spend: 0,
      start_date: new Date().toISOString().slice(0, 10),
      end_date: null,
      status: "draft",
      utm_campaign: "",
    },
  });

  const createCampaign = useMutation({
    mutationFn: (values: z.infer<typeof campaignSchema>) =>
      createCampaignMutation({ data: values }),
    onSuccess: () => {
      setSaving(false);
      toast.success("Campanha criada com sucesso.");
      form.reset();
    },
    onError: () => {
      setSaving(false);
      toast.error("Não foi possível criar a campanha. Tente novamente.");
    },
  });

  async function onCreate(values: z.infer<typeof campaignSchema>) {
    setSaving(true);
    void createCampaign.mutate(values);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-secondary">
            Marketing · Orçamento
          </p>
          <h1 className="text-3xl text-primary">Orçamento manual de campanhas</h1>
        </div>
        <Button
          type="button"
          variant="outline"
          className="flex items-center gap-2"
          onClick={() => void form.handleSubmit(onCreate)()}
        >
          <Plus className="size-4" /> Nova campanha
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Definir orçamento e gasto real</CardTitle>
          <CardDescription>
            Insira o orçamento planejado e o gasto confirmado para cada campanha de divulgação. Os
            valores são usados no dashboard com dados reais.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onCreate)} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome da campanha</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex.: Divulgação grupo WhatsApp" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="platform"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plataforma</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex.: Meta Ads" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Orçamento (R$)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="0,00" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="actual_spend"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gasto real (R$)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="0,00" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Rascunho</SelectItem>
                          <SelectItem value="active">Ativa</SelectItem>
                          <SelectItem value="paused">Pausada</SelectItem>
                          <SelectItem value="completed">Concluída</SelectItem>
                          <SelectItem value="archived">Arquivada</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <CardFooter>
                <Button type="submit" disabled={saving || createCampaign.isPending}>
                  {saving || createCampaign.isPending ? (
                    <Loader2 className="mr-2 size-4 animate-spin" />
                  ) : null}
                  Salvar campanha
                </Button>
              </CardFooter>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="border-t border-border pt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg text-primary">Campanhas cadastradas</h2>
          <span className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            Em memória até validação com sessão real
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Nenhuma campanha cadastrada ainda. Preencha o formulário acima para registrar sua primeira
          campanha com orçamento manual.
        </p>
      </div>
    </div>
  );
}
