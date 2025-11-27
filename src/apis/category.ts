import http from '@/utils/http'

export function geCategoryAPI(id){
  return http({
    url:'/category/',
    params:{
      id
    }
  })
}
