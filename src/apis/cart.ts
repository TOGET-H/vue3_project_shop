// 加入购物车
import http from '@/utils/http'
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
