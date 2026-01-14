<template>
  <div>
    <h1>User Profile</h1>

    <p v-if="loading">Loading user…</p>
    <p v-if="error" style="color: red;">{{ error }}</p>

    <div v-if="user && !loading">
      <p><strong>User ID:</strong> {{ user.user_id }}</p>
      <p><strong>First name:</strong> {{ user.first_name }}</p>
      <p><strong>Last name:</strong> {{ user.last_name }}</p>

      <h2>Selling</h2>
      <ul v-if="user.selling.length">
        <li v-for="item in user.selling" :key="item.item_id">
          <router-link :to="`/item/${item.item_id}`">
            {{ item.name }} — {{ item.description }}
          </router-link>
        </li>
      </ul>
      <p v-else>Not selling any items.</p>

      <h2>Bidding on</h2>
      <ul v-if="user.bidding_on.length">
        <li v-for="item in user.bidding_on" :key="item.item_id">
          <router-link :to="`/item/${item.item_id}`">
            {{ item.name }} — {{ item.description }}
          </router-link>
        </li>
      </ul>
      <p v-else>No active bids.</p>

      <h2>Auctions ended</h2>
      <ul v-if="user.auctions_ended.length">
        <li v-for="item in user.auctions_ended" :key="item.item_id">
          <router-link :to="`/item/${item.item_id}`">
            {{ item.name }} — {{ item.description }}
          </router-link>
        </li>
      </ul>
      <p v-else>No ended auctions.</p>
    </div>
  </div>
    <!-- CREATE ITEM LINK -->
  <div style="margin: 1rem 0;">
    <router-link to="/create-item">
      <button>Create New Item</button>
    </router-link>
  </div>
</template>

<script>
import { coreService } from "../services/core.service";

export default {
  name: "User",
  data() {
    return {
      user: null,
      loading: true,
      error: ""
    };
  },
  mounted() {
    const userId = localStorage.getItem("user_id");

    if (!userId) {
      this.error = "You are not logged in";
      this.loading = false;
      return;
    }

    coreService
      .getUserProfile(userId)
      .then(user => {
        this.user = user;
      })
      .catch(err => {
        this.error = err;
      })
      .finally(() => {
        this.loading = false;
      });
  }
};
</script>

<style scoped>
h2 {
  margin-top: 1.5rem;
}
ul {
  padding-left: 1rem;
}
li {
  margin-bottom: 0.5rem;
}
</style>
