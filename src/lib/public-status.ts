/** Copy visible to visitors. Technical status codes remain unchanged in the data model. */
export function publicStatusLabel(value: string): string {
  switch (value) {
    case "VERIFIED":
      return "Evidencia disponible";
    case "IN_PROGRESS":
      return "En desarrollo";
    case "DOCUMENTED":
      return "Documentado";
    case "TARGET":
      return "En planificación";
    case "PRIVATE":
      return "Evidencia reservada";
    case "ARCHIVED":
      return "Archivado";
    default:
      return "Estado por confirmar";
  }
}
