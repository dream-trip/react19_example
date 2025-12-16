import { Handle, Position } from 'reactflow'
import type { NodeProps } from 'reactflow'
import { Input } from 'antd'
import TextIconUrl from './text.svg';
import TimerUrl from './timer.svg';
import PlayUrl from './play.svg';
import LinkUrl from './link.svg';
import GptUrl from './gpt.svg';
import DelUrl from './delete.svg';

export default function TextToTextNode(_: NodeProps) {
  return (
    <div className="w-[360px] rounded-xl border-2 border-green-400 bg-white shadow">
      <div className="flex items-center justify-between border-b border-green-400">
        <div className="flex items-center h-12 px-4 py-2  ">
          <img src={TextIconUrl} alt="text" className="w-8 h-8 mr-2" />
          <span className="font-semibold text-gray-600">Text to Text</span>
          <div className="flex items-center h-6 ml-1 px-1  bg-gray-200 rounded-full">
            <img src={TimerUrl} alt="timeline" className="w-3 h-3"/>
            <span className="text-xs ">5s</span>
          </div>
        </div>
        <img src={PlayUrl} alt="play" className="w-8 h-8 pr-2"/>
      </div>
      <div className="p-2 space-y-3">
        <div className="flex items-center justify-between text-xs h-6 font-bold">
          <div>Creative Instruction*</div>
          <div className="flex border rounded-full px-2 py-0.1 border-gray-300 "><img src={LinkUrl} alt="link" className="rotate-275 w-4 h-4"/> Add PDF</div>
        </div>
        <Input.TextArea
          rows={3}
          placeholder="Describe the story or idea you want to explore"
          style={{resize:'none'}}
        />
        <div className="text-xs h-4 mt-2 font-bold">Choose AI Model(s)*</div>
        <div className="flex flex-wrap items-center min-h-[60] border border-gray-200 rounded-md p-2">
          <button className="bg-gray-600 text-white px-3 py-2 rounded-2xl">+ Add models</button>
          <div className="inline-flex items-center ml-1 border border-gray-600 text-gray-800 px-3 py-2 rounded-2xl">
              <img src={GptUrl} alt="gpt" className="w-4 h-4 mr-1" />
              <span>GPT-4o Mini</span>
              <img src={DelUrl} alt="delete" className="w-4 h-4 ml-1"/>
          </div>
        </div>
      </div>



      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  )
}
