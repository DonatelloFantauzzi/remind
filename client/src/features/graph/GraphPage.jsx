import UploadZone from "../documents/UploadZone";

export default function GraphPage() {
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
