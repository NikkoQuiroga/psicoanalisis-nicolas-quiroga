// One public origin for canonical URLs and structured data, including local previews.
export const SITE_URL = "https://nicolasquiroga.com.ar";

export function canonicalPath(pathname) {
  const path = pathname.replace(/\/+$/, "") + "/";
  return path === "/psicoanalista-olivos/" ? "/psicologo-olivos/" : path;
}
