import { Button } from "@/components/ui/button"

export default function FilterBar({ genres, selected, onSelect }) {
  const options = ["Todos", ...genres]

  return (
    <div role="group" aria-label="Filtrar por gênero" className="flex flex-wrap gap-2">
      {options.map((genre) => {
        const isActive = selected === genre

        return (
          <Button
            key={genre}
            size="sm"
            variant={isActive ? "default" : "outline"}
            aria-pressed={isActive}
            className={isActive ? "ring-2 ring-primary/40 ring-offset-2" : ""}
            onClick={() => onSelect(genre)}
          >
            {genre}
          </Button>
        )
      })}
    </div>
  )
}