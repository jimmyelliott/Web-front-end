<template>
    <div>
        <em v-if="loading">Loading item...</em>

        <div v-if="item">
            <h1>{{ item.name }}</h1>

            <p><strong>Description:</strong> {{ item.description }}</p>

            <p>
                <strong>Seller:</strong>
                {{ item.first_name }} {{ item.last_name }}
            </p>

            <p>
                <strong>Starting bid:</strong>
                £{{ item.starting_bid }}
            </p>

            <p>
                <strong>Current bid:</strong>
                £{{ item.current_bid }}
            </p>

            <p v-if="item.current_bid_holder">
                <strong>Highest bidder:</strong>
                {{ item.current_bid_holder.first_name }}
                {{ item.current_bid_holder.last_name }}
            </p>

            <p v-else>
                <em>No bids yet</em>
            </p>

            <p>
                <strong>Ends:</strong>
                {{ new Date(item.end_date).toLocaleString() }}
            </p>

            <!-- ✅ Bid form -->
            <div v-if="isLoggedIn">
                <h3>Place a bid</h3>

                <form @submit.prevent="submitBid">
                    <input
                        type="number"
                        v-model.number="bidAmount"
                        placeholder="Enter bid amount"
                        required
                    />
                    <button>Bid</button>
                </form>
            </div>

            <p v-else>
                <em>You must be logged in to place a bid</em>
            </p>
        </div>

        <div v-if="error" style="color:red">{{ error }}</div>
    </div>
</template>

<script>
import { coreService } from "../services/core.service";

export default {
    data() {
        return {
            item: null,
            error: "",
            loading: true,
            bidAmount: null
        };
    },
    computed: {
        isLoggedIn() {
            return !!localStorage.getItem("session_token");
        }
    },
    mounted() {
        const item_id = this.$route.params.item_id;

        coreService.SingleItem(item_id)
            .then(item => {
                this.item = item;
                this.loading = false;
            })
            .catch(err => {
                this.error = err;
                this.loading = false;
            });
    },
    methods: {
        submitBid() {
            const item_id = this.$route.params.item_id;

            coreService.bidOnItem(item_id, this.bidAmount)
                .then(() => {
                    // Reload item to show updated bid
                    return coreService.SingleItem(item_id);
                })
                .then(item => {
                    this.item = item;
                    this.bidAmount = null;
                })
                .catch(err => {
                    this.error = err;
                });
        }
    }
};
</script>


