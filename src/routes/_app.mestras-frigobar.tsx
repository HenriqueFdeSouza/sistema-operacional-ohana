import { createFileRoute } from "@tanstack/react-router";
import { MestrasPage } from "@/components/mestras-page";
import { mestrasFrigService } from "@/services/mestras-novas";

export const Route = createFileRoute("/_app/mestras-frigobar")({
  head: () => ({ meta: [{ title: "Mestras Frigobar — OhanaPark" }] }),
  component: () => (
    <MestrasPage
      title="Chaves Mestras • Frigobar"
      description="Saída e retorno das chaves mestras do frigobar."
      service={mestrasFrigService}
      setores={mestrasFrigService.setores}
    />
  ),
});
