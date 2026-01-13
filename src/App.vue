<template>
    <div>
        <nav>
            <router-link to="/"> Home </router-link>
            <router-link to="/login"> Login </router-link>
            <router-link to="/items"> Items </router-link>
            <router-link to="/about"> About </router-link>
            <router-link to="/register"> Register </router-link>
        </nav>
        <router-view/>
    </div>
</template>

<style scoped>

</style>