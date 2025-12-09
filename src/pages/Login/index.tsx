import React from 'react';
import { useState, useEffect } from 'react';
import type { LoginParam } from '@/api/types/user';
import { api } from '@/api';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = ()=>{
  const navigate = useNavigate();
  const [form, setForm ] = useState<LoginParam>({
    username: '',
    password: '',
    captcha: '',
    captchaUuid: ''
  });
  const [captchaUrl, setCaptchaUrl] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState({
    username: '',
    password: '',
    captcha: ''
  })
  const refreshCaptcha = async ()=>{
    try{
      const response = await api.user.useCaptcha();
      const blob = (response.data as any)?.data ?? (response.data as any);
      if (blob) {
        setCaptchaUrl(URL.createObjectURL(blob as Blob));
      } else {
        setCaptchaUrl(undefined);
      }
      const uuid = (response as any)?.headers?.uuid ?? (response.data as any)?.uuid ?? '';
      setForm(prev => ({...prev, captchaUuid: uuid}));
    }catch(e){
      console.error("获取验证码失败", e);
    }
  }
  const handleChange = (key: keyof LoginParam, value: string)=>{
    setForm(prev => ({...prev, [key]: value}));
    setErrors(prev => ({...prev, [key]: ''}));
  }
  const validateField = (key: keyof LoginParam)=>{
    let msg = '';
    if(key === 'username' && !form.username.trim()){
      msg = '用户名不能为空';
    }
    if(key === 'password' && !form.password.trim()){
      msg = '密码不能为空';
    }
    if(key === 'captcha' && !form.captcha.trim()){
      msg = '验证码不能为空';
    }
    setErrors(prev => ({...prev, [key]: msg}));
  }
  const handleReset = ()=>{
    setForm({
      username: '',
      password: '',
      captcha: '',
      captchaUuid: ''
    });
    setErrors({
      username: '',
      password: '',
      captcha: ''
    });
  }
  const handleSubmit = (e: React.FormEvent) =>{
    e.preventDefault();
    const newErrors = {
      username: form.username ? '' : '用户名不能为空',
      password: form.password ? '' : '密码不能为空',
      captcha: form.captcha ? '' : '验证码不能为空'
    }
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some(msg => msg);
    if(!hasErrors){
      // 提交表单
      api.user.login(form)
        .then((res) => {
          if (res.code === 200) {
              sessionStorage.setItem('token', res.data.token);

              navigate('/home');
          }else{
            console.error("登录失败", res.message);
          }
        })
        .catch(err => {
          console.error("登录失败", err);
        })
    }
  }
  useEffect(()=>{
    refreshCaptcha();
  }, [])
  return (
    <div className="grid h-full bg-lime-700 justify-center items-center">
      <div className="w-xl h-auto bg-emerald-100 p-2 rounded-xl shadow-xl shadow-lime-200">
        <h2 className="text-2xl font-semibold text-center mb-6">用户登录</h2>
        <form className="space-y-5" onSubmit={handleSubmit} onReset={handleReset}>
          <div className="grid grid-cols-[100px_1fr] items-center">
            <label className="justify-self-center text-gray-700 mb-1 after:ml-0.5 after:text-red-500 after:content-['*']">用户名</label>
            <input type="text" className="  border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
              placeholder="请输入用户名"
              value={form.username}
              onChange={e=> handleChange('username', e.target.value)}
              onBlur={()=>validateField('username')}
              />
          </div>
           { errors.username&&(<p className="ml-26 text-red-500 text-sm mt-1">{errors.username}</p>)}
          <div className="grid grid-cols-[100px_1fr] items-center">
            <label className="justify-self-center text-gray-700 mb-1 after:ml-1  after:text-red-500 after:content-['*'] after:inline-block  after:translate-y-0.5">密码</label>
            <input type="password" className="border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
              placeholder="请输入密码"
              value={form.password}
              onChange={e=> handleChange('password', e.target.value)}
              onBlur={()=>validateField('password')}
              />
          </div>
          { errors.password&&(<p className=" ml-26 text-red-500 text-sm mt-1">{errors.password}</p>)}
          <div className="grid grid-cols-[100px_1fr] items-center">
            <label className="justify-self-center text-gray-700 mb-1 after:ml-0.5 after:text-red-500 after:content-['*']">验证码</label>
            <div className="flex items-center gap-3">
              <input type="text" className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="请输入验证码"
                value={form.captcha}
                onChange={e=> handleChange('captcha', e.target.value)}
                onBlur={()=>validateField('captcha')}
                />
                <img
                  src={captchaUrl}
                  alt="验证码"
                  className="h-10 rounded cursor-pointer border"
                  onClick={refreshCaptcha}
                  />
            </div>
          </div>
          {errors.captcha&&(<p className="ml-26 text-red-500 text-sm mt-1">{errors.captcha}</p>)}
          <div className="grid grid-cols-3 gap-6 mt-4 justify-center content-center">
          <button type="button" className=" bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors">
            注册
          </button>
          <button type="reset" className=" bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors">
            重置
          </button>
          <button type="submit" className=" bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors">
            登录
          </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
