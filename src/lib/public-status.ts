/** Public descriptions. Internal states stay unchanged in source data. */
export function publicStatusLabel(value: string): string {
  switch (value) {
    case "VERIFIED": return "Proyecto destacado";
    case "IN_PROGRESS": return "En desarrollo";
    case "DOCUMENTED": return "Proyecto";
    case "TARGET": return "En diseño";
    case "PRIVATE": return "Privado";
    case "ARCHIVED": return "Anterior";
    default: return "Proyecto";
  }
}
export function productStatusLabel(value: string): string {
  switch (value) {
    case "VERIFIED":
    case "IN_PROGRESS": return "En desarrollo";
    case "DOCUMENTED": return "En preparación";
    case "TARGET": return "En diseño";
    default: return "Más información";
  }
}
