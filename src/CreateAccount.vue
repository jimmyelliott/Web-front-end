<template>
  <div>
    <h1>Create Account</h1>

    <form @submit.prevent="handleSubmit">
      <label>First name:</label>
      <input v-model="first_name" />
      <br /><br />

      <label>Last name:</label>
      <input v-model="last_name" />
      <br /><br />

      <label>Email:</label>
      <input type="email" v-model="email" />
      <br /><br />

      <label>Password:</label>
      <input type="password" v-model="password" />
      <br /><br />

      <button>Create account</button>

      <p v-if="error" style="color:red">{{ error }}</p>
      <p v-if="success" style="color:green">{{ success }}</p>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      error: "",
      success: ""
    }
  },
  methods: {
    async handleSubmit() {
      this.error = ""
      this.success = ""

      if (!this.first_name || !this.last_name || !this.email || !this.password) {
        this.error = "All fields are required"
        return
      }

      try {
        const res = await fetch("http://localhost:3333/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            first_name: this.first_name,
            last_name: this.last_name,
            email: this.email,
            password: this.password
          })
        })

        if (!res.ok) {
          const body = await res.json()
          this.error = body.error_message || "Account creation failed"
          return
        }

        this.success = "Account created successfully!"
        this.first_name = ""
        this.last_name = ""
        this.email = ""
        this.password = ""

      } catch (err) {
        this.error = "Server not available"
      }
    }
  }
}
</script>
