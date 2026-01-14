<template>
  <div>
    <!-- Loading state -->
    <em v-if="loading">Loading item...</em>

    <!-- Item info -->
    <div v-if="item && !loading">
      <h1>{{ item.name }}</h1>

      <p><strong>Description:</strong> {{ item.description }}</p>
      <p><strong>Seller:</strong> {{ item.first_name }} {{ item.last_name }}</p>
      <p><strong>Starting bid:</strong> £{{ item.starting_bid }}</p>
      <p><strong>Current bid:</strong> £{{ item.current_bid || item.starting_bid }}</p>

      <!-- Highest bidder -->
      <p v-if="item.current_bid_holder">
        <strong>Highest bidder:</strong>
        {{ item.current_bid_holder.first_name }} {{ item.current_bid_holder.last_name }}
        (ID: {{ item.current_bid_holder.user_id }})
      </p>
      <p v-else><em>No bids yet</em></p>

      <p><strong>Ends:</strong> {{ new Date(item.end_date).toLocaleString() }}</p>

      <!-- Bid form for logged-in users -->
      <div v-if="isLoggedIn">
        <h3>Place a bid</h3>
        <form @submit.prevent="submitBid">
          <input
            type="number"
            v-model.number="bidAmount"
            placeholder="Enter bid amount"
            :min="item.current_bid ? item.current_bid + 1 : item.starting_bid + 1"
            required
          />
          <button type="submit">Bid</button>
        </form>
      </div>

      <div v-if="item">
          <router-link :to="`/item/${item.item_id}/questions`">
              <button>View Questions</button>
          </router-link>
      </div>


      <!-- Message if not logged in -->
      <p v-else><em>You must be logged in to place a bid</em></p>

      <!-- Error display -->
      <div v-if="error" style="color:red">{{ error }}</div>
    </div>
  </div>
</template>

<script>
import { coreService } from "../services/core.service";

export default {
  name: "Item",
  data() {
    return {
      item: null,
      loading: true,
      error: "",
      bidAmount: null
    };
  },
  computed: {
    // Check if user is logged in
    isLoggedIn() {
      return !!localStorage.getItem("session_token");
    }
  },
  mounted() {
    this.loadItem();
  },
  methods: {
    // Load item from backend
    loadItem() {
      this.loading = true;
      this.error = "";
      const item_id = this.$route.params.item_id;

      coreService.SingleItem(item_id)
        .then(itemData => {
          this.item = itemData;
        })
        .catch(err => {
          console.error("Failed to load item:", err);
          this.error = err.message || err || "Failed to load item";
        })
        .finally(() => {
          this.loading = false;
        });
    },

    // Place a bid
    submitBid() {
      if (!this.isLoggedIn) {
        this.error = "You must be logged in to bid";
        return;
      }

      const item_id = this.$route.params.item_id;

      coreService.bidOnItem(item_id, this.bidAmount)
        .then(response => {
          console.log("Bid response:", response);
          this.bidAmount = null; // Clear input
          this.loadItem();       // Reload item to reflect updated bid
        })
        .catch(err => {
          console.error("Bid failed:", err);
          this.error = err.error_message || err.message || err || "Bid failed";
        });
    }
  }
};
</script>

<style scoped>
input[type="number"] {
  margin-right: 0.5rem;
  padding: 0.3rem;
}
button {
  padding: 0.3rem 0.6rem;
}
h3 {
  margin-top: 1rem;
}
</style>

