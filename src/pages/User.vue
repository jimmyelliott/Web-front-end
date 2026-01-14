<template>
  <div>
    <h1>My Profile</h1>
    <p>User ID: {{ userId }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      userId: localStorage.getItem("user_id")
    }
  }
}
</script>

