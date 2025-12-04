import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/login-index.vue'
import Layout from '@/views/Layout/out-index.vue'
import Home from '@/views/Home/home-index.vue'
import Category from '@/views/Category/category-index.vue'
import SubCategory from '@/views/SubCategory/sub-index.vue'
import Detail from '@/views/Detail/detail-index.vue'
import CartList from '@/views/CartList/cart-index.vue'
import CheckOut from '@/views/CheckOut/checkout-index.vue'
import Pay from '@/views/Pay/Pay-index.vue'
import PayBack from '@/views/Pay/PayBack.vue'
import Member from '@/views/Member/member-index.vue'
import UserOrder from '@/views/Member/components/UserOrder.vue'
import UserInfo from '@/views/Member/components/UserInfo.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: Home
        },
        {
          path: 'category/:id',
          component: Category
        },
        {
          path: 'category/sub/:id',
          component: SubCategory
        },
        {
          path: 'detail/:id',
          component: Detail
        },
        {
          path: 'cartlist',
          component: CartList
        },
        {
          path: 'checkout',
          component: CheckOut
        },
        {
          path: 'pay',
          component: Pay
        },
        {
          path: 'paycallback', // 注意路径，必须是paycallback
          component: PayBack
        },
        {
          path: 'member',
          component: Member,
          children:[
            {
              path:'order',
              component:UserOrder
            },
            {
              path:'user',
              component:UserInfo
            }
          ]
        },
      ]
    },
    {
      path: '/login',
      component: Login
    },
  ],

  scrollBehavior() {
    return {
      top: 0
    }
  }

})

export default router
