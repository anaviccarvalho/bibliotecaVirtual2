const listeners = new Map() 

export function subscribe(event, handler) {
  if (!listeners.has(event)) listeners.set(event, new Set())
  listeners.get(event).add(handler)

  return () => unsubscribe(event, handler)
}

export function unsubscribe(event, handler) {
  listeners.get(event)?.delete(handler)
}

export function emit(event, payload = {}) {
  const data = { type: event, time: new Date(), ...payload }

  listeners.get(event)?.forEach((handler) => handler(data))
  listeners.get("*")?.forEach((handler) => handler(data)) 
}