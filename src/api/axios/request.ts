import { message } from "antd";
import axios from "axios";
import type {AxiosRequestConfig } from "axios";
import { ContentTypeEnum } from "./requestEnum";
const http = axios.create({
  baseURL: import.meta.env.RSBUILD_APP_BASE_URL,
  headers: {
    "Content-Type": ContentTypeEnum.JSON
  },
  withCredentials: true,
  timeout: 600000
});

http.interceptors.request.use((config)=>{
  const token = sessionStorage.getItem('token');
  if(token){
    config.headers['Authorization'] = token;
  }
  return config;
},(error)=>{
  return Promise.reject(error);
});

http.interceptors.response.use((response)=>{
  if(response.config.responseType === 'blob' || response.config.responseType === 'arraybuffer'){
    return response;
  }
  return response.data;
}, (error) => {
  const status = error.response?.status;
  let msg = '网络错误';
  switch(status) {
    case 400:
      msg = '请求错误';
      break;
    case 401:
      msg = '未授权，请登录';
      sessionStorage.removeItem('token');
      break;
    case 403:
      msg = '拒绝访问';
      break;
    case 404:
      msg = `请求地址出错: ${error.response?.config?.url}`;
      break;
    case 408:
      msg = '请求超时';
      break;
    case 500:
      msg = '服务器内部错误';
      sessionStorage.removeItem('token');
      break;
    case 501:
      msg = '服务未实现';
      break;
    case 502:
      msg = '网关错误';
      break;
    case 503:
      msg = '服务不可用';
      break;
    case 504:
      msg = '网关超时';
      break;
    case 505:
      msg = 'HTTP版本不受支持';
      break;
    default:
      msg = '网络连接故障';
  }
  message.error(msg);
  return Promise.reject(error);
});

function request<T=any>(config: AxiosRequestConfig): Promise<T>{
  return http.request<any, T>(config);
}
export default { request };













