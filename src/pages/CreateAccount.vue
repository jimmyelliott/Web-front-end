<template>
    <div>
        <h1>Create Account</h1>

        <form @submit.prevent="createAccount">
            <div>
                <label>First name:</label>
                <input v-model="first_name" required />
            </div>

            <div>
                <label>Last name:</label>
                <input v-model="last_name" required />
            </div>

            <div>
                <label>Email:</label>
                <input type="email" v-model="email" required />
            </div>

            <div>
                <label>Password:</label>
                <input type="password" v-model="password" required />
            </div>

            <button>Create account</button>
        </form>

        <p v-if="error" style="color:red">{{ error }}</p>
    </div>
</template>

<script>
import { coreService } from "../services/core.service";

export default {
    data() {
        return {
            first_name: "",
            last_name: "",
            email: "",
            password: "",
            error: ""
        };
    },
    methods: {
        createAccount() {
            coreService.createAccount(
                this.first_name,
                this.last_name,
                this.email,
                this.password
            )
            .then(() => {
                this.$router.push("/login");
            })
            .catch(err => {
                this.error = err;
            });
        }
    }

};
</script>
