<template>
    <div class="welcome">
        <h1>Welcome!</h1>
        <p>You have successfully logged in.</p>
        <p>Redirecting to home…</p>
    </div>
</template>

<script>
export default {
    mounted() {
        setTimeout(() => {
            this.$router.push("/");
        }, 3000);
    }
};
</script>

<style scoped>
.welcome {
    text-align: center;
    margin-top: 5rem;
}
</style>
