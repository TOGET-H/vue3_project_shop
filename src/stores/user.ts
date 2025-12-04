import { defineStore } from 'pinia'
import { loginAPI } from '@/apis/user'
import { mergeCartAPI } from '@/apis/cart'
import { ref } from 'vue'
import { useCartStore } from '@/stores/cartstore'
export const useUserStore = defineStore('user',() =>{
const userInfo = ref({})
//登录
  const getUserInfo = async ({account, password}) => {
    const res = await loginAPI({account, password})
    console.log(res.result)
    userInfo.value = res.result
    // 合并购物车
    const cartStore = useCartStore()
    await mergeCartAPI(cartStore.cartList.map(item => {
      return {
        skuId: item.skuId,
        selected: item.selected,
        count: item.count
      }
    }))

    cartStore.getCartList()
  }

  const clearUserInfo = () => {
    userInfo.value = {}
    const cartStore = useCartStore()
    cartStore.clearCart()

  }

  return {userInfo, getUserInfo, clearUserInfo}
},
{
    persist: true,
  },
)
