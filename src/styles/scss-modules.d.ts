// *.module.scss を import した際の型定義
declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
