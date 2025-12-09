import { useState } from 'react';
interface Field {
  id: string;
  name: string;
}

const PowerManage = () =>{
  const [fields, _] = useState<Field[]>([
    { id: '1', name: '用户ID'},
    { id: '2', name: '用户名' },
    { id: '3', name: '邮箱' },
    { id: '4', name: '注册时间' },
    { id: '5', name: '最后登录时间' },
  ]);
  const [dropFields, setDropFields] = useState<Field[]>([]);
  const [isOver, setIsOver] = useState<boolean>(false);
  const onDragStart = (e: React.DragEvent, field: Field)=>{
    e.dataTransfer.setData("field", JSON.stringify(field));
  }
  const onDragOver = (e: React.DragEvent)=>{
    e.preventDefault();
    setIsOver(true);
  }
   const onDragLeave =()=>{
    setIsOver(false);
   }
   const onDrop =(e: React.DragEvent)=>{
    e.preventDefault();
    const data = e.dataTransfer.getData("field");
    if(!data) return;
    const field = JSON.parse(data) as Field;
    setDropFields(prev=>{
      if(prev.some(f=>f.id === field.id)) return prev;
      return [...prev, field];
    })
    setIsOver(false);
   }



  return (
    <div className="flex gap-4 p-6 h-[500px]">
      {/* 左侧字段列表 */}
      <div className="w-1/3 bg-white p-4 rounded-xl shadow p-4">
        <h2 className="text-lg font-bold mb-2">字段列表</h2>
        <ul className="space-y-2">
          {
            fields.map(f=>(
              <li key={f.id}
                draggable
                onDragStart={e=>onDragStart(e,f)}
                className="cursor-grab active:cursor-grabbing p-2 bg-blue-50 hover:bg-blue-100 rounded-md">
                  {f.name}
              </li>
            ))
          }
        </ul>
      </div>
      {/* 右侧拖拽区域 */}
      <div className={`flex-1 rounded-xl border-2 p-4 transition-all${isOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <h2 className="text-lg font-bold mb-2">拖拽到此区域</h2>
        {dropFields.length === 0 ? (<div className="text-gray-400">请将左侧字段拖入这里</div>) : (
          <ul className="space-y-2">
            {
              dropFields.map(f=>(
                <li key={f.id} className="p-2 bg-green-50 rounded-md border border-green-300">{f.name}</li>
              ))
            }
          </ul>
        )}
      </div>
    </div>
  );
}

export default PowerManage;
