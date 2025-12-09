import http from '@/api/axios/request';
import * as CategoryType from '@/api/types/food';
import { ContentTypeEnum } from '@/api/axios/requestEnum';

export const foodApi = {
  getCategoryList() {
    return http.request<CategoryType.Category>({
      url: "/api/category/tree",
      headers: {
        'Content-Type': ContentTypeEnum.FORM_URLENCODED
      },
      method: "get"
    })
  },
  addCategory(data: CategoryType.CategoryAdd){
    return http.request<CategoryType.Category>({
      url: "/api/category/add",
      method: "post",
      data
    })
  },
  updateCategory(data: CategoryType.CategoryUpdate){
    return http.request<CategoryType.Category>({
      url: "/api/category/update",
      method: "put",
      data
    })
  },
  deleteCategory(id: number){
    return http.request<CategoryType.Category>({
      url: `/api/category/delete/${id}`,
      headers: {
        'Content-Type': ContentTypeEnum.FORM_URLENCODED
      },
      method: "delete"
    })
  },
  addDish(data: CategoryType.DishAdd){
    return http.request<CategoryType.ResultForAdd>({
      url: "/api/dish/add",
      method: "post",
      data
    })
  },
  getDish(data: CategoryType.DishQuery){
    return http.request<CategoryType.ResultForDishList>({
      url: "/api/dish/list",
      method: "post",
      data
    })
  }
}











































