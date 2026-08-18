import { createFileRoute } from "@tanstack/react-router";
import { MestrasPage } from "@/components/mestras-page";
import { mestrasGovService } from "@/services/mestras-novas";

export const Route = createFileRoute("/_app/mestras-governanca")({
  head: () => ({ meta: [{ title: "Mestras Governança — OhanaPark" }] }),
  component: () => (
    <MestrasPage
      title="Chaves Mestras • Governança"
      description="Saída e retorno das chaves mestras da governança."
      service={mestrasGovService}
      setores={mestrasGovService.setores}
    />
  ),
});
