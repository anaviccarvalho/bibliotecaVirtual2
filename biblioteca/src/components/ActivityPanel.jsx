import { useEffect, useState } from "react"
import { subscribe } from "@/lib/eventBus"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

const MAX_ENTRIES = 20
let nextId = 0 

export default function ActivityPanel() {
  const [entries, setEntries] = useState([])

  useEffect(() => {
    function handleEvent({ type, message, time }) {
      setEntries((prev) =>
        [{ id: nextId++, type, message, time }, ...prev].slice(0, MAX_ENTRIES)
      )
    }

    const unsubscribe = subscribe("*", handleEvent)
    return unsubscribe 
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade</CardTitle>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma atividade ainda.</p>
        ) : (
          <ScrollArea className="h-48">
            <ul className="space-y-2 pr-3">
              {entries.map(({ id, message, time }) => (
                <li key={id} className="text-sm">
                  <span className="mr-2 text-xs text-muted-foreground">
                    {time.toLocaleTimeString("pt-BR")}
                  </span>
                  {message}
                </li>
              ))}
            </ul>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}