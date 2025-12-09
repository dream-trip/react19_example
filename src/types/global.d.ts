declare module '*.module.less' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.less' {
  const content: { [key: string]: string };
  export default content;
}



declare interface Result<T= any>{
  code: number;
  data: T;
  message: string;
}

// export {};


