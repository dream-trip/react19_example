import http from '@/api/axios/request';
import * as UserType from '@/api/types/user';
import { ContentTypeEnum } from '../axios/requestEnum';

export const userApi = {
  uploadImage(formData: FormData) {
    return http.request<Result<UserType.ImageUrl>>({
      url: "/api/upload/image",
      method: "post",
      headers: {
        'Content-Type': ContentTypeEnum.FORM_DATA
      },
      data: formData
    })
  },
  getUserInfo(id: number) {
    return http.request<Result<UserType.UserInfoData>>({
      url: "/api/test/userInfo",
      headers: {
        'Content-Type': ContentTypeEnum.FORM_URLENCODED
      },
      method: "post",
      data: {id:id}
    })
  },
  addUser(obj: UserType.UserInfoParam) {
    return http.request<Result<UserType.AddUserInfo>>({
      url: "/api/registry/addUser",
      method: "post",
      data: obj
    })
  },
  useCaptcha() {
      return http.request<Result<Blob>>({
        url: "/api/random/captcha",
        method: "get",
        responseType: 'blob'
      })
  },
  login(userInfo: UserType.LoginParam) {
    return http.request<UserType.LoginResult>({
      url: "/api/auth/login",
      method: "post",
      data: userInfo
    })
  }
}







































