import { createFileRoute } from "@tanstack/react-router";
import { MestrasPage } from "@/components/mestras-page";
import { mestrasSegService } from "@/services/mestras-novas";

export const Route = createFileRoute("/_app/mestras-seguranca")({
  head: () => ({ meta: [{ title: "Mestras Segurança — OhanaPark" }] }),
  component: () => (
    <MestrasPage
      title="Chaves Mestras • Segurança"
      description="Saída e retorno das chaves mestras da segurança."
      service={mestrasSegService}
      setores={mestrasSegService.setores}
    />
  ),
});
