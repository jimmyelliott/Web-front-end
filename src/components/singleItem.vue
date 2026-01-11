<template>
    <h1>singleItem</h1>

    <em v-if="loading">Loading item...</em>

        <ul v-if="items.length">
            <li v-for="item in items" :key="items.item_id">
                <router-link :to="'/item/' + item.item_id">
                    {{ item.name + ' by ' + item.first_name}} 
                </router-link>
            </li>
        </ul>

        <div v-if="error">
            {{ error }}
        </div>
</template>

<script>
    import {coreService} from "../services/core.service"

    export default {
        data(){
            return{
                items: [],
                error: "",
                loading: true
            }
        },
        mounted(){
            coreService.ssingleItem()
            .then(items => {
                this.items = items
                this.loading = false
            })
            .catch(error => this.error = error)
        }
    }
</script>