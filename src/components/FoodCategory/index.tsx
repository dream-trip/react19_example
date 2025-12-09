import { useState, useEffect } from 'react';
import type {MenuCategory} from '@/types/menu';
import { ChevronDown, ChevronUp } from "lucide-react";
import {api} from '@/api';

const FoodCategory = () => {
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [expandIds, setExpandIds] = useState<number[]>([]);
  const fetchCategories = () =>{
    api.food.getCategoryList().then((res)=>{
      const transformedData = res.data.map((item: any) => ({
        ...item,
        isDeleted: item.isDeleted ? 1 : 0
      }));
      setCategories(transformedData);
    });
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  const toggleExpand = (id: number) => {
    setExpandIds(prev=>prev.includes(id)? prev.filter(i=>i!==id): [...prev, id]);
  }
  const renderCategories = (cats: MenuCategory[])=> {
    return (<ul className="space-y-1">
      {cats.map((cat: MenuCategory)=> (
        <li key={cat.id} className='ml-2'>
          <div className="flex justify-between items-center">
            <div>
              {cat.children && cat.children.length>0 && expandIds.includes(cat.id) ?
                <ChevronUp size={16} className="inline-block mr-1 cursor-pointer" onClick={()=>toggleExpand(cat.id)}/> :
                cat.children && cat.children.length>0 ?
                <ChevronDown size={16} className="inline-block mr-1 cursor-pointer" onClick={()=>toggleExpand(cat.id)}/> :
                <span className="inline-block w-4 mr-1"/>
              }
              <span className='ml-1'>{cat.name}</span>
            </div>
            <div className="flex space-x-2">
              <button className="ml-auto text-sm text-blue-600 hover:underline" onClick={()=>{}}>添加</button>
              <button className="ml-auto text-sm text-blue-600 hover:underline" onClick={()=>{}}>修改</button>
              <button className="ml-auto text-sm text-blue-600 hover:underline" onClick={()=>{}}>删除</button>
            </div>
         </div>
         {
          cat.children && cat.children.length>0 && expandIds.includes(cat.id) && (
            <div className="ml-4 mt-1 border-l pl-2">
              {renderCategories(cat.children)}
            </div>
          )
         }
        </li>
      ))}
    </ul>)
  }
  return (
    <div className="h-full ">
      <div className="text-lg font-bold h-[60px] text-center leading-[60px]">菜品分类</div>
      <div className="max-h-[calc(100vh-60px)] p-6 overflow-auto">{renderCategories(categories)}</div>
    </div>
    );
}

export default FoodCategory;


























































