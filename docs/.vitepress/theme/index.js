import DefaultTheme from 'vitepress/theme'
import './custom.css'
import { onMounted } from 'vue'

export default {
    extends: DefaultTheme,
    setup() {
        onMounted(() => {
            document.querySelectorAll('.task-list-item input').forEach((input) => {
                input.removeAttribute('disabled')
            })
        })
    }
}