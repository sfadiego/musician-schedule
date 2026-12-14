import { PageHeader } from "./page-header";

// Pantallas sin construir. El diseño de referencia es prototipo.html
export function Placeholder({ title, rules, actions }: { title: string; rules: string; actions?: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title} actions={actions} />
      <p className="text-sm text-muted-foreground">Pendiente · reglas de negocio {rules}</p>
    </>
  );
}
