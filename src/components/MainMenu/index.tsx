import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { MenuItem } from "@/types/menu";
import { ChevronDown, ChevronRight } from "lucide-react";
const MainMenu = ({menu}:{menu: MenuItem[]}) =>{
  const [openKeys, setOpenKeys] = useState<number[]>([]);
  const navigate = useNavigate();
  const toggleMenu = (id: number) => {
    setOpenKeys((prev) =>
      prev.includes(id)
        ? prev.filter((key) => key !== id)
        : [...prev, id]
    );
  };
  const openDetail = (item: MenuItem) => {
    if(item.link){
      navigate(item.link);
    }
  }
  const renderMenu = (items: MenuItem[]) => {
    return (
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <div className="flex items-center justify-between p-2 rounded hover:bg-gray-100 cursor-pointer"
              onClick={()=>item.children && toggleMenu(item.id)}
            >
              <div className="flex items-center gap-2">
                {item.icon && <span>{item.icon}</span>}
                <span onClick={()=>openDetail(item)}>{item.label}</span>
              </div>
              {item.children && (
                openKeys.includes(item.id) ? <ChevronDown size={16}/> : <ChevronRight size={16}/>
              )}
            </div>
            {
              item.children && openKeys.includes(item.id)&&(
                <div className="ml-6 border-l pl-4 mt-1 space-y-1">
                  {renderMenu(item.children)}
                </div>
              )
            }
          </li>
        ))}
      </ul>
    );
  }
  return (<div>{renderMenu(menu)}</div>);
}

export default MainMenu;
