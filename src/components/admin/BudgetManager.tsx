import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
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
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createCampaignMutation } from "@/lib/admin/mutations.server";

import { campaignDetailsSchema } from "@/lib/admin/rules";

type Campaign = z.infer<typeof campaignDetailsSchema>;

export function BudgetManager() {
  const createCampaign = useServerFn(createCampaignMutation);
  const queryClient = useQueryClient();
  const form = useForm<Campaign>({
    resolver: zodResolver(campaignDetailsSchema),
    defaultValues: {
      name: "",
      platform: "",
      budget: 0,
      actual_spend: 0,
      start_date: "",
      end_date: null,
      status: "draft",
    },
  });
  const { isSubmitting } = form.formState;

  async function onCreate(data: Campaign) {
    try {
      await createCampaign({ data });
    } catch {
      toast.error("Não foi possível criar a campanha. Confira os dados e tente novamente.");
      return;
    }
    form.reset();
    toast.success("Campanha criada com sucesso.");
    await queryClient.invalidateQueries({ queryKey: ["admin"] });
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
            <form noValidate onSubmit={form.handleSubmit(onCreate)} className="space-y-4">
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
                        <Input
                          {...field}
                          type="number"
                          min={0}
                          step="0.01"
                          value={Number.isNaN(field.value) ? "" : field.value}
                          onChange={(event) => field.onChange(event.currentTarget.valueAsNumber)}
                        />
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
                        <Input
                          {...field}
                          type="number"
                          min={0}
                          step="0.01"
                          value={Number.isNaN(field.value) ? "" : field.value}
                          onChange={(event) => field.onChange(event.currentTarget.valueAsNumber)}
                        />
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
                      <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger onBlur={field.onBlur} ref={field.ref}>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                        </FormControl>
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
                <FormField
                  control={form.control}
                  name="start_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data de início</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="end_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data de término (opcional)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="date"
                          value={field.value ?? ""}
                          onChange={(event) => field.onChange(event.currentTarget.value || null)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <CardFooter className="px-0">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
                  Salvar campanha
                </Button>
              </CardFooter>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Button asChild variant="outline">
        <Link to="/admin/campaigns">Consultar campanhas cadastradas</Link>
      </Button>
    </div>
  );
}
