import { useEffect, useState } from 'react'

/**
 * False while rendering on the server and during hydration, true after the component has mounted.
 * Use it to switch on JS-only entrance animations without ever hiding content in the prerendered HTML.
 */
export function useArmed() {
  const [armed, setArmed] = useState(false)
  useEffect(() => setArmed(true), [])
  return armed
}
