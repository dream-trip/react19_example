import { useRef, useState } from 'react'
import type { Node, Edge } from 'reactflow'

type Snapshot = {
  nodes: Node[]
  edges: Edge[]
}

export function useFlowHistory(
  getState: () => Snapshot,
  setState: (s: Snapshot) => void
) {
  const undoStack = useRef<Snapshot[]>([])
  const redoStack = useRef<Snapshot[]>([])
  const restoring = useRef(false)
  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)

  const syncFlags = () => {
    setCanUndo(undoStack.current.length > 0)
    setCanRedo(redoStack.current.length > 0)
  }

  const snapshot = () => {
    if (restoring.current) return
    undoStack.current.push(structuredClone(getState()))
    redoStack.current = []
    syncFlags()
  }

  const unlock = () => {
    requestAnimationFrame(() => {
      restoring.current = false
    })
  }

  const undo = () => {
    if (!undoStack.current.length) return
    restoring.current = true
    redoStack.current.push(structuredClone(getState()))
    setState(undoStack.current.pop()!)
    unlock()
    syncFlags()
  }

  const redo = () => {
    if (!redoStack.current.length) return
    restoring.current = true
    undoStack.current.push(structuredClone(getState()))
    setState(redoStack.current.pop()!)
    unlock()
    syncFlags()
  }

  return { snapshot, undo, redo, canUndo, canRedo }
}
