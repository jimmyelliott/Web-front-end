<template>
    <div>
        <h1>{{welcome_message}}</h1>
        <p>Counter: {{ counter }}</p>
        <button v-on:click="incrament"> Add One</button>

        <p v-if="counter >= 5">Big number</p>
        <p v-else>Little number</p>

        <Login/>
    </div>
</template>

<script>
    import Login from "./Login.vue"

    export default{
        data(){
            return{
                welcome_message: "Hello World Pibble",
                counter: 0
            }
        },
        methods: {
            incrament(){
               this.counter ++; 
            }
        },
        components: {
            Login
        }
    }
</script>