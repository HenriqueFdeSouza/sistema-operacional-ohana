import { createFileRoute } from "@tanstack/react-router";
import { MestrasPage } from "@/components/mestras-page";
import { mestrasPrestService } from "@/services/mestras-novas";

export const Route = createFileRoute("/_app/mestras-prestadores")({
  head: () => ({ meta: [{ title: "Prestadores — OhanaPark" }] }),
  component: () => (
    <MestrasPage
      title="Chaves Mestras • Prestadores"
      description="Saída e retorno das chaves mestras de prestadores de serviço."
      service={mestrasPrestService}
      setores={mestrasPrestService.setores}
    />
  ),
});
