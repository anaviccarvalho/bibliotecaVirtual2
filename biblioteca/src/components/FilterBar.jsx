import { Button } from "@/components/ui/button"

export default function FilterBar({ genres, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {["Todos", ...genres].map((genre) => (
        <Button
          key={genre}
          size="sm"
          variant={selected === genre ? "default" : "outline"}
          onClick={() => onSelect(genre)}
        >
          {genre}
        </Button>
      ))}
    </div>
  )
}