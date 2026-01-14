<template>
    <div>
        <h1>Login</h1>

        <form @submit.prevent="login">
            <div>
                <label>Email:</label>
                <input type="email" v-model="email" required />
            </div>

            <div>
                <label>Password:</label>
                <input type="password" v-model="password" required />
            </div>

            <button>Login</button>
        </form>

        <p v-if="error" style="color:red">{{ error }}</p>
    </div>
</template>

<script>
import { coreService } from "../services/core.service";

export default {
    data() {
        return {
            email: "",
            password: "",
            error: ""
        };
    },
    methods: {
        login() {
            coreService.login(this.email, this.password)
                .then(({ user_id, token }) => {
                    localStorage.setItem("user_id", user_id);
                    localStorage.setItem("token", token);
                    window.dispatchEvent(new Event("storage"));


                    this.$router.push("/welcome");
                })
                .catch(err => {
                    this.error = err;
                });
        }
    }
};
</script>
