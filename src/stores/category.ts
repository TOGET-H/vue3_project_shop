import { ref,  } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/layout'

export const useCounterStore = defineStore('category', () => {
const categoryList = ref([])

const geicateory = async () => {
  const res = await getCategoryAPI()
  console.log(res)
  categoryList.value = res.result || []
}

return {
  categoryList,
  geicateory
}
})
