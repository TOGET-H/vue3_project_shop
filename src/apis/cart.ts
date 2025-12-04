// 加入购物车
import http from '@/utils/http'
import { da } from 'element-plus/es/locales.mjs'
export const insertCartAPI = ({ skuId, count }) => {
  return http({
    url: '/member/cart',
    method: 'POST',
    data: {
      skuId,
      count
    }
  })
}


export const findNewCartList = () => {
  return http({
    url: '/member/cart',
  })
}


export const delCartAPI = (ids) => {
  return http({
    url: '/member/cart',
    method: 'DELETE',
    data: {
      ids
    }
  })
}

export const mergeCartAPI = (data) => {
  return http({
    url: '/member/cart/merge',
    method: 'POST',
    data
  })
}
