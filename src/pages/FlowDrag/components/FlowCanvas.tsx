import {
  ReactFlow,
  Background,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  Controls
} from 'reactflow'
import type {
  Node,
  Edge,
  NodeChange,
  EdgeChange,
  Connection
} from 'reactflow'
import 'reactflow/dist/style.css'
import { Button } from 'antd'
import { useCallback, useEffect, useState } from 'react'

import TextToTextNode from './nodes/TextToTextNode'
import TextToImageNode from './nodes/TextToImageNode'
import { useFlowHistory } from './useFlowHistory'

const nodeTypes = {
  text: TextToTextNode,
  image: TextToImageNode
}

const initialNodes: Node[] = [
  { id: '1', type: 'text', position: { x: 100, y: 200 }, data: {} },
  { id: '2', type: 'image', position: { x: 800, y: 200 }, data: {} }
]

export default function FlowCanvas() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes)
  const [edges, setEdges] = useState<Edge[]>([])

  const history = useFlowHistory(
    () => ({ nodes, edges }),
    ({ nodes, edges }) => {
      setNodes(nodes)
      setEdges(edges)
    }
  );
  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((n) => applyNodeChanges(changes, n))
  }, [])

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges((e) => applyEdgeChanges(changes, e))
  }, [])

  const onConnect = useCallback((params: Connection) => {
    setEdges((e) => addEdge(params, e))
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'z') history.undo()
      if (e.ctrlKey && e.shiftKey && e.key === 'Z') history.redo()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div className="w-full h-full">
      <div className="absolute z-10 top-4 left-4 flex gap-2">
        <Button onClick={history.undo} disabled={!history.canUndo}>
          Undo
        </Button>
        <Button onClick={history.redo} disabled={!history.canRedo}>
          Redo
        </Button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeDragStart={() => history.snapshot()}
        onConnectStart={() => history.snapshot()}
        onNodesDelete={() => history.snapshot()}
        onEdgesDelete={() => history.snapshot()}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  )
}
