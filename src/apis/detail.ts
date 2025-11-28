import http from '@/utils/http'

export const getdetailAPI = (id) => {
  return http({
    url: '/goods',
    params: {
      id
    }
  })
}
