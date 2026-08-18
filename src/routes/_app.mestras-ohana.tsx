import { createFileRoute } from "@tanstack/react-router";
import { MestrasPage } from "@/components/mestras-page";
import { mestrasOhanService } from "@/services/mestras-novas";

export const Route = createFileRoute("/_app/mestras-ohana")({
  head: () => ({ meta: [{ title: "Mestras Ohana — OhanaPark" }] }),
  component: () => (
    <MestrasPage
      title="Chaves Mestras • Ohana"
      description="Saída e retorno das chaves mestras do Ohana."
      service={mestrasOhanService}
      setores={mestrasOhanService.setores}
    />
  ),
});
