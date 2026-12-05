import { useDocumentsStore } from "../documents/documentsStore";
import UploadZone from "../documents/UploadZone";

export default function GraphPage() {
  const documents = useDocumentsStore((state) => state.documents);
  const loaded = useDocumentsStore((state) => state.loaded);
  const error = useDocumentsStore((state) => state.error);
  if (!loaded) return null;

  if (documents.length === 0 && !error) {
    return (
      <div className="flex flex-col">
        <h1 className="text-2xl font-semibold text-fg">
          Comincia dai tuoi documenti
        </h1>
        <p className="mt-2 text-sm text-muted">
          Carica appunti, dispense e PDF: Re:Mind ne estrae i concetti e li
          collega in un grafo da esplorare.
        </p>
        <div className="mt-8">
          <UploadZone large />
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-fg">Grafo</h1>
      <p className="mt-2 text-sm text-muted">
        Qui arriverà il Knowledge Graph.
      </p>
      <div className="mt-6 max-w-xl">
        <UploadZone />
      </div>
    </div>
  );
}
