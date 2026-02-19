import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import home from './components/home.vue'
import info from './components/info.vue'
import NotFound from './components/NotFound.vue'
import cyusa from './components/cyusa.vue'
import MultiTable from './components/MultiTable.vue'
import chess from './components/chess.vue'

const routes = [
    {
        path: '/home',
        component: home
    },
    {
        path: '/info',
        component: info
    },
    {
        path: '/:pathMatch(.*)*',
        component: NotFound
    },
    {
        path : '/cyusa',
        component : cyusa
    },
    {
        path: '/multitable',
        component: MultiTable
    },
    {
        path: '/chess',
        component: chess
    }
]
const router = createRouter({
    history: createWebHistory(),
    routes,
})

createApp(App).use(router).mount('#app')