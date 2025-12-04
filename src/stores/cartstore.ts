import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useUserStore } from './user'
import { insertCartAPI, findNewCartList, delCartAPI } from '@/apis/cart'

export const useCartStore =defineStore('cart', () => {
  const userStore = useUserStore()
  const isLogin = computed(()=>userStore.userInfo.token)
const cartList = ref([])

const getCartList = async () => {
  if(isLogin.value){
    const res = await findNewCartList()
    cartList.value = res.result
  }
}

 const addCart = async (goods) => {
    const { skuId, count } = goods
    if(isLogin.value) {
      await insertCartAPI({skuId,count})
      await getCartList()
    }else{
        const item = cartList.value.find((item) => goods.skuId === item.skuId)
    if (item) {
      // 找到了
      item.count++
    } else {
      // 没找到
      cartList.value.push(goods)
    }

    }


    // 添加购物车操作
    // 已添加过 - count + 1
    // 没有添加过 - 直接push
    // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
  //   const item = cartList.value.find((item) => goods.skuId === item.skuId)
  //   if (item) {
  //     // 找到了
  //     item.count++
  //   } else {
  //     // 没找到
  //     cartList.value.push(goods)
  //   }
   }


  const delCart =  async (skuId) => {
    if(isLogin.value){
      await delCartAPI([skuId])
      await getCartList()
    }else{
          const item = cartList.value.findIndex((item) => skuId === item.skuId)
   cartList.value.splice(item, 1)
    }
    // 删除购物车操作
    // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过

  }


  //计算
 const allcount = computed(()=>cartList.value.reduce((pre, cur) => pre + cur.count, 0))
const allprice =  computed(()=>cartList.value.reduce((pre, cur) => pre + cur.count * cur.price, 0))


const selectedcount = computed(()=> cartList.value.filter((item) => item.selected).reduce((pre, cur) => pre + cur.count, 0))
const selectedprice = computed(()=> cartList.value.filter((item) => item.selected).reduce((pre, cur) => pre + cur.count * cur.price, 0))



//单选
const singleCheck = (skuId,selected)=>{
  console.log(skuId,selected)
  // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
  const item = cartList.value.find((item) => skuId === item.skuId)
  if (item) {
    // 找到了
    item.selected = selected
  }
}

//清除购物车
const clearCart = async () => {
  if(isLogin.value){
    await delCartAPI(cartList.value.map((item) => item.skuId))
    await getCartList()
  }else{
    cartList.value = []
  }
}



//全选
const isAll = computed(()=>cartList.value.every((item) => item.selected))

const allCheck = (selected)=>{
  cartList.value.forEach((item) => item.selected = selected)
}

return {
  cartList,
  addCart,
  delCart,
  allcount,
  allprice,
  singleCheck,
  isAll,
  allCheck,
  selectedcount,
  selectedprice,
  clearCart,
  getCartList
}
},
{
  persist:true
})
