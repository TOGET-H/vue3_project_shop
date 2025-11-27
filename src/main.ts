import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './styles/common.scss'

import { useIntersectionObserver } from '@vueuse/core'
// 测试接口
// import { getCat } from '@/apis/testAPI'

// getCat().then(res => {
//   console.log(res)
// })

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

app.directive('img-lazy', {
  mounted(el, binding) {
  useIntersectionObserver(
  el,
  ([isIntersecting ]) => {
    if (isIntersecting) {
      el.src = binding.value
    }
  },
)
  }
})
