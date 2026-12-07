import { useState, type FormEvent } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  communityAvailability,
  groupChangeSchema,
  type CommunityGroup,
} from "@/lib/admin/community";
import { changeCommunityGroup } from "@/lib/admin/community.functions";
import { communityGroupsQuery } from "@/lib/admin/queries";

const statuses = {
  standby: "Em espera",
  active: "Ativo",
  paused: "Pausado",
  full: "Cheio",
  archived: "Arquivado",
} satisfies Record<CommunityGroup["status"], string>;

export function CommunityGroups() {
  const { data } = useSuspenseQuery(communityGroupsQuery());
  const [editing, setEditing] = useState<CommunityGroup | "new" | null>(null);
  if (!data.authorized) {
    return <h1 className="text-2xl text-primary">Acesso não autorizado</h1>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl text-primary">Grupos de WhatsApp</h1>
        {data.canEdit && <Button onClick={() => setEditing("new")}>Cadastrar grupo</Button>}
      </div>
      <p className="text-sm text-muted-foreground">
        A atualização da contagem e do histórico depende da operação atômica de snapshots. O CTA
        público continua direcionando ao ScanHub.
      </p>
      {data.canEdit && editing && (
        <GroupForm
          key={editing === "new" ? "new" : editing.id}
          group={editing === "new" ? null : editing}
          close={() => setEditing(null)}
        />
      )}
      {data.groups.length === 0 && (
        <p className="text-sm text-muted-foreground">Nenhum grupo cadastrado.</p>
      )}
      <div className="divide-y divide-border">
        {data.groups.map((group) => {
          const availability = communityAvailability(group, data.now);
          return (
            <div key={group.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div className="min-w-0 space-y-1">
                <h2 className="break-words font-semibold text-primary">{group.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {statuses[group.status]} · Prioridade {group.priority}
                </p>
                <p className="text-sm text-muted-foreground">
                  {availability.status === "unavailable"
                    ? "Ocupação indisponível"
                    : `${group.current_members} membros · ${availability.spotsLeft} vagas`}
                </p>
                {group.id === data.preferredId && (
                  <p className="text-sm font-medium text-primary">Primeiro na ordem de seleção</p>
                )}
              </div>
              {data.canEdit && (
                <Button variant="outline" onClick={() => setEditing(group)}>
                  Editar
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GroupForm({ group, close }: { group: CommunityGroup | null; close: () => void }) {
  const save = useServerFn(changeCommunityGroup);
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const fields = new FormData(event.currentTarget);
    const settings = {
      name: fields.get("name"),
      invite_url: fields.get("invite_url"),
      operational_capacity: Number(fields.get("operational_capacity")),
      priority: Number(fields.get("priority")),
      status: fields.get("status"),
    };
    const validated = groupChangeSchema.safeParse(
      group
        ? { operation: "edit", id: group.id, updatedAt: group.updated_at, settings }
        : { operation: "create", settings },
    );
    if (!validated.success) {
      setError("Confira o nome, o convite oficial e os valores de capacidade e prioridade.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const result = await save({ data: validated.data });
      if (!result.saved) {
        setError("O grupo foi alterado. Feche o formulário e abra a versão atualizada.");
        await queryClient.invalidateQueries({ queryKey: ["admin", "community-groups"] });
        return;
      }
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
      toast.success(group ? "Grupo atualizado." : "Grupo cadastrado em espera.");
      close();
    } catch {
      setError("Não foi possível salvar o grupo. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{group ? "Editar grupo" : "Cadastrar grupo em espera"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <fieldset disabled={saving} className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="group-name">Nome</Label>
              <Input
                id="group-name"
                name="name"
                minLength={2}
                maxLength={120}
                required
                defaultValue={group?.name}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="group-invite">Convite oficial do WhatsApp</Label>
              <Input
                id="group-invite"
                name="invite_url"
                type="url"
                required
                defaultValue={group?.invite_url ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="group-capacity">Capacidade operacional</Label>
              <Input
                id="group-capacity"
                name="operational_capacity"
                type="number"
                min={1}
                max={2147483647}
                required
                defaultValue={group?.operational_capacity}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="group-priority">Prioridade</Label>
              <Input
                id="group-priority"
                name="priority"
                type="number"
                required
                defaultValue={group?.priority ?? 0}
              />
            </div>
            {group && (
              <div className="space-y-2">
                <Label htmlFor="group-status">Status</Label>
                <select
                  id="group-status"
                  name="status"
                  defaultValue={group.status}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  {Object.entries(statuses).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </fieldset>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Salvando…" : "Salvar grupo"}
            </Button>
            <Button type="button" variant="outline" onClick={close} disabled={saving}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
