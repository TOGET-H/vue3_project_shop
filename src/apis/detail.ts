import http from '@/utils/http'

export const getdetailAPI = (id) => {
  return http({
    url: '/goods',
    params: {
      id
    }
  })
}

/*
 * @param {Number} id - 商品id
 * @param {Number} type - 1代表24小时热销榜 2代表周热销榜
 * @param {Number} limit - 获取个数
 */
export const fetchHotGoodsAPI = ({ id, type, limit = 3 }) => {
  return http({
    url:'/goods/hot',
    params:{
      id,
      type,
      limit
    }
  })
}
