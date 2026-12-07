import { queryOptions } from "@tanstack/react-query";
import { getAdminIdentity, getAdminModule } from "./admin.functions";
import { getCommunityGroups } from "./community.functions";
import type { AdminModule } from "./rules";
export const adminIdentityQuery = () =>
  queryOptions({
    queryKey: ["admin", "identity"],
    queryFn: () => getAdminIdentity(),
    staleTime: 0,
    gcTime: 0,
    retry: false,
  });
export const adminModuleQuery = (module: AdminModule) =>
  queryOptions({
    queryKey: ["admin", module],
    queryFn: () => getAdminModule({ data: { module } }),
    staleTime: 0,
    gcTime: 0,
    retry: false,
  });

export const communityGroupsQuery = () =>
  queryOptions({
    queryKey: ["admin", "community-groups"],
    queryFn: () => getCommunityGroups(),
    gcTime: 0,
    retry: false,
  });
