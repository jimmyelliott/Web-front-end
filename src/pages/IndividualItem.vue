<template>
    <h1>Items</h1>

    <em v-if="loading">Loading items...</em>

        <li>
            {{ item.name }}
        </li>


    <div v-if="error">{{ error }}</div>
</template>

<script>
import { coreService } from "../services/core.service"

export default {
    data() {
        return {
            item: "",
            error: "",
            loading: true
        }
    },
    mounted() {
        coreService.SingleItem()
            .then(item => {
                this.item = item
                this.loading = false
            })
            .catch(err => {
                this.error = err
                this.loading = false
            })
    }
}
</script>
