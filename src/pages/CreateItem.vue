<template>
  <div style="padding: 20px;">
    <h1>Create New Item</h1>

    <form @submit.prevent="submit" style="max-width: 400px;">
      <div style="margin-bottom: 1rem;">
        <label>Name:</label>
        <input type="text" v-model="name" required />
      </div>

      <div style="margin-bottom: 1rem;">
        <label>Description:</label>
        <textarea v-model="description" required></textarea>
      </div>

      <div style="margin-bottom: 1rem;">
        <label>Starting Bid (£):</label>
        <input type="number" v-model.number="starting_bid" required />
      </div>

      <div style="margin-bottom: 1rem;">
        <label>End Date (timestamp in ms):</label>
        <input type="number" v-model.number="end_date" required />
      </div>

      <button type="submit">Create Item</button>
    </form>

    <p v-if="error" style="color:red; margin-top: 1rem;">{{ error }}</p>
    <p v-if="success" style="color:green; margin-top: 1rem;">Item created successfully!</p>
  </div>
</template>

<script>
import { coreService } from "../services/core.service";

export default {
  name: "CreateItem",
  data() {
    return {
      name: "",
      description: "",
      starting_bid: null,
      end_date: null,
      error: "",
      success: false
    };
  },
  methods: {
    submit() {
      this.error = "";
      this.success = false;

      coreService.createItem(
        this.name,
        this.description,
        this.starting_bid,
        this.end_date
      )
      .then(() => {
        this.success = true;
        this.name = "";
        this.description = "";
        this.starting_bid = null;
        this.end_date = null;
      })
      .catch(err => {
        this.error = err;
      });
    }
  }
};
</script>

<style scoped>
input, textarea {
  width: 100%;
  padding: 0.3rem;
  box-sizing: border-box;
}
button {
  padding: 0.5rem 1rem;
  cursor: pointer;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
}
button:hover {
  background-color: #0056b3;
}
</style>
