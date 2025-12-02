import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { componentPlugin } from '@/components'
import App from './App.vue'
import router from './router'
import './styles/common.scss'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { lazyPlugin } from './directives'



const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// 测试接口
// import { getCat } from '@/apis/testAPI'

// getCat().then(res => {
//   console.log(res)
// })

const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(lazyPlugin)
app.use(componentPlugin)
app.mount('#app')


