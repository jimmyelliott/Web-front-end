<template>
    <div>
        <nav>
            <router-link to="/"> Home </router-link>
            <router-link to="/login"> Login </router-link>
            <router-link to="/UserInfo"> info </router-link>

            <!-- Only visible when logged in -->
            <router-link v-if="loggedIn" to="/user">
                User
            </router-link>

            <router-link to="/items"> Items </router-link>
            <router-link to="/register"> Register </router-link>
        </nav>

        <router-view />
    </div>
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      loggedIn: !!localStorage.getItem("session_token")
    };
  },
  mounted() {
    window.addEventListener("storage", this.syncAuth);
  },
  beforeUnmount() {
    window.removeEventListener("storage", this.syncAuth);
  },
  methods: {
    syncAuth() {
      this.loggedIn = !!localStorage.getItem("session_token");
    }
  }
};
</script>


<style scoped>
</style>