import info from "./components/info.vue";
import home from "./components/home.vue";
import { createWebHistory, createRouter } from "vue-router";
import { createApp } from "vue";
import App from "./App.vue";
const routes = [
    {path : '/home' , component : home},
    {path : '/info' , component : info}
]
const router = createRouter ({
    history : createWebHistory,
    routes,
})
 createApp(App).use(router).mount('#app')