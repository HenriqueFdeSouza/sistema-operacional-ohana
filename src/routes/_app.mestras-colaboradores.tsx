import { createFileRoute } from "@tanstack/react-router";
import { MestrasPage } from "@/components/mestras-page";
import { mestrasColabService } from "@/services/mestras-novas";

export const Route = createFileRoute("/_app/mestras-colaboradores")({
  head: () => ({ meta: [{ title: "Colaboradores — OhanaPark" }] }),
  component: () => (
    <MestrasPage
      title="Chaves Mestras • Colaboradores"
      description="Saída e retorno das chaves mestras de colaboradores."
      service={mestrasColabService}
      setores={mestrasColabService.setores}
    />
  ),
});
