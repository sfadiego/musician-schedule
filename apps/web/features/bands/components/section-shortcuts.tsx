import { ButtonLink } from "@/components/ui/actions/button-link";

// Los `id` son los de cada sección de Perfil, en el orden en que aparecen
const sections = [
  { id: "mis-datos", label: "Datos" },
  { id: "agrupaciones", label: "Agrupaciones" },
  { id: "agrupacion", label: "Nombre y estado" },
  { id: "formatos", label: "Formatos" },
  { id: "cobro", label: "Cobro" },
  { id: "administracion", label: "Cuota" },
  { id: "logotipo", label: "Logotipo" },
  { id: "cotizacion", label: "Cotización" },
  { id: "mensajes", label: "WhatsApp" },
];

/** Accesos rápidos en celular (reglas 2.9). */
export function SectionShortcuts() {
  return (
    <nav aria-label="Secciones del perfil" className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 py-1 md:hidden">
      {sections.map((section) => (
        <ButtonLink key={section.id} href={`#${section.id}`} variant="outline" className="shrink-0">
          {section.label}
        </ButtonLink>
      ))}
    </nav>
  );
}
