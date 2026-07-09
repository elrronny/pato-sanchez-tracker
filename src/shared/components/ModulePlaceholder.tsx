interface ModulePlaceholderProps {
  title: string
  description: string
}

/**
 * Placeholder temporal para módulos que todavía no se construyen.
 * Cuando se implemente un módulo de verdad, su página deja de usar esto.
 */
export function ModulePlaceholder({ title, description }: ModulePlaceholderProps) {
  return (
    <div>
      <h2 className="font-display italic text-2xl text-paper mb-1">{title}</h2>
      <p className="text-xs text-muted mb-6">{description}</p>
      <div className="card p-8 text-center border-dashed">
        <p className="text-sm text-muted">Este módulo todavía no está construido.</p>
        <p className="text-xs text-muted mt-1">
          Ver la arquitectura v1.1, sección "Próximos pasos", para el orden recomendado.
        </p>
      </div>
    </div>
  )
}
