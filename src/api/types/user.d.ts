export interface UserInfoData {
  id: number
  userName: string
  passWord: string
  realName: string
  gender: string
  phone: string
  email: string
  avatar: string
}
export interface ImageUrl {
  url: string
}
export interface AddUserInfo {
  message: string
}

export interface UserInfoParam {
  avatar: string
  userName: string
  passWord: string
  realName: string
  gender: string
  phone: string
  email: string
}

export interface LoginParam {
  username: string
  password: string
  captcha: string
  captchaUuid: string
}

export interface LoginResult {
  code: number;
  data: {
    token: string;
  };
  message: string;
}
