import { Handle, Position } from 'reactflow'
import type { NodeProps } from 'reactflow'
import { Input, Select } from 'antd'
import ImageUrl from './image.svg';
import TimerUrl from './timer.svg';
import PlayUrl from './play.svg';
import DelUrl from './delete.svg';
import ConchUrl from './conch.svg';

export default function TextToImageNode(_: NodeProps) {
  const handleChange = (value:string) => {
    console.log('Value changed:', value);
  };
  return (
    <div className="w-[360px] rounded-xl border-2  border-blue-400 bg-white shadow">
      <div className="flex items-center justify-between border-b border-blue-400">
        <div className="flex items-center h-12 px-4 py-2">
          <img src={ImageUrl} alt="image" className="w-8 h-8 mr-2"/>
          <span className="font-semibold text-gray-600">Text to Image</span>
          <div className="flex items-center h-6 ml-1 px-1  bg-gray-200 rounded-full">
            <img src={TimerUrl} alt="timeline" className="w-3 h-3"/>
            <span className="text-xs ">5s-30s</span>
          </div>
        </div>
        <img src={PlayUrl} alt="play" className="w-8 h-8 pr-2"/>
      </div>

      <div className="p-2 space-y-3">
        <div className="text-xs h-6 font-bold">
          Creative Instruction*
        </div>
        <Input.TextArea
          rows={3}
          placeholder="Describe the image subjects and styles"
          style={{resize:'none'}}
        />
        <div className="text-xs h-4 font-bold mt-2">
          Aspect Ratio
        </div>
        <div className="nodrag nopan">
          <Select
            onChange={handleChange}
            className="w-full"
            defaultValue="16:9"
            options={[
              { label: '1:1', value: '1:1' },
              { label: '16:9', value: '16:9' }
            ]}
          />
        </div>
        <div className="text-xs h-4 mt-2 font-bold">Choose AI Model(s)*</div>
        <div className="flex flex-wrap items-center min-h-[60] border border-gray-200 rounded-md p-2">
          <button className="text-nowrap bg-gray-600 text-white px-3 py-2 rounded-2xl">+ Add models</button>
          <div className="inline-flex flex-nowrap items-center ml-1 border border-gray-600 text-gray-800 mt-2 px-3 py-2 rounded-2xl">
              <img src={ConchUrl} alt="conch" className="w-4 h-4 mr-1" />
              <span className="text-nowrap">Hailuo Image 01</span>
              <img src={DelUrl} alt="delete" className="w-4 h-4 ml-1"/>
          </div>
        </div>
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  )
}
