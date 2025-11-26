import http from '@/utils/http'


export function getCat() {
  return http({
    url: 'home/category/head',
  })

}
