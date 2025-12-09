export type Category = Result<CategoryItem[]>

export interface CategoryItem {
  id: number;
  name: string;
  parentId: number | null;
  sort: number;
  status: number;
  isDeleted: boolean;
  createTime: string;
  updateTime: string;
  children?: CategoryItem[];
}

export interface CategoryAdd {
  name: string;
  parentId: number | null;
}


export interface CategoryUpdate {
  id: number
  name: string
  sort: number
  status: number
}

export interface DishAdd {
  id?: number
  name: string
  description: string
  image: string
  unit: string
  price: number
  categoryName: string
  categoryId: number,
  createTime?: string
  updateTime?: string
}

export type ResultForAdd = Result<string>

export type ResultForDishList = Result<{list: DishAdd[], total: number}>

export interface DishQuery {
  dishName: string
  minPrice: number | null
  maxPrice: number | null
  categoryId: number | null
  startTime: string
  endTime: string
  pageNumber: number
  pageSize: number
}





























