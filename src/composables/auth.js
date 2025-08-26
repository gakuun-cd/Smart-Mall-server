import { useCookies } from "@vueuse/integrations/useCookies.mjs";

const TpkenKey="admin-token"
const cookie=useCookies()

// 获取token
export function getToken(){
    return cookie.get(TpkenKey)
}

//设置token
export function setToken(token){
    return cookie.set(TpkenKey,token)
}

//清除token
export function removeToken(){
    return cookie.remove(TpkenKey)
}