<template>
  <div style="padding: 20px;">
    <h1>User Info</h1>

    <div v-if="!token">
      <p><em>You are not logged in.</em></p>
    </div>

    <div v-else>
      <p><strong>User ID:</strong> {{ userId }}</p>
      <p><strong>Session Token:</strong> {{ token }}</p>

      <button @click="copyToken" style="margin-top: 10px;">Copy Token</button>
      <p v-if="copied" style="color:green">Token copied to clipboard!</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "UserInfo",
  data() {
    return {
      userId: localStorage.getItem("user_id") || "Not set",
      token: localStorage.getItem("session_token") || null,
      copied: false
    };
  },
  methods: {
    copyToken() {
      if (this.token) {
        navigator.clipboard.writeText(this.token);
        this.copied = true;
        setTimeout(() => (this.copied = false), 2000);
      }
    }
  }
};
</script>

<style scoped>
button {
  padding: 5px 10px;
  cursor: pointer;
}
</style>
