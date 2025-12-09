export interface MenuItem {
  id: number;
  label: string;
  icon?: React.ReactNode;
  link?: string;
  children?: MenuItem[];
}


export interface MenuCategory {
  createTime: string;
  id: number;
  isDeleted: number;
  name: string;
  parentId: number | null;
  sort: number;
  status: number;
  updateTime: string;
  children?: MenuCategory[];
}
