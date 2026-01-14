<template>
  <div>
    <h1>Questions for "{{ itemName }}"</h1>

    <em v-if="loading">Loading questions…</em>
    <p v-if="error" style="color:red">{{ error }}</p>

    <!-- Ask a question (if not creator) -->
    <div v-if="!isCreator && isLoggedIn" style="margin-bottom: 1rem;">
      <input
        type="text"
        v-model="newQuestion"
        placeholder="Ask a question about this item"
      />
      <button @click="submitQuestion">Submit Question</button>
    </div>
    <p v-else-if="!isLoggedIn"><em>Login to ask a question</em></p>

    <ul v-if="questions.length">
      <li v-for="q in questions" :key="q.question_id" style="margin-bottom:1rem;">
        <strong>Q:</strong> {{ q.question_text }}<br />
        <strong>A:</strong>
        <span v-if="q.answer_text">{{ q.answer_text }}</span>
        <em v-else>Not answered yet</em>

        <!-- Answer input for creator -->
        <div v-if="isCreator && !q.answer_text" style="margin-top:0.5rem;">
          <input
            type="text"
            v-model="q.newAnswer"
            placeholder="Type your answer"
          />
          <button @click="submitAnswer(q)">Submit</button>
        </div>
      </li>
    </ul>

    <p v-if="!loading && !questions.length">No questions yet.</p>

    <router-link :to="`/item/${itemId}`">
      <button>Back to Item</button>
    </router-link>
  </div>
</template>

<script>
import { coreService } from "../services/core.service";

export default {
  name: "ItemQuestions",
  data() {
    return {
      questions: [],
      itemName: "",
      itemId: null,
      creatorId: null,
      loggedInUserId: localStorage.getItem("user_id"),
      newQuestion: "",
      loading: true,
      error: ""
    };
  },
  computed: {
    isCreator() {
      return this.loggedInUserId == this.creatorId;
    },
    isLoggedIn() {
      return !!this.loggedInUserId;
    }
  },
  mounted() {
    this.loadQuestions();
  },
  methods: {
    async loadQuestions() {
      this.itemId = this.$route.params.item_id;
      this.loading = true;
      this.error = "";

      try {
        // Fetch questions
        const questions = await coreService.getItemQuestions(this.itemId);
        questions.forEach(q => q.newAnswer = "");
        this.questions = questions;

        // Fetch item to get creator and name
        const item = await coreService.SingleItem(this.itemId);
        this.itemName = item.name;
        this.creatorId = item.creator_id;
      } catch (err) {
        console.error("Failed to load questions:", err);
        this.error = err.message || err || "Failed to load questions";
      } finally {
        this.loading = false;
      }
    },

    async submitAnswer(question) {
      if (!question.newAnswer) return;
      try {
        await coreService.answerQuestion(question.question_id, question.newAnswer);
        question.answer_text = question.newAnswer;
        question.newAnswer = "";
      } catch (err) {
        console.error("Answer failed:", err);
        this.error = err.message || err || "Failed to submit answer";
      }
    },

    async submitQuestion() {
      if (!this.newQuestion) return;
      try {
        await coreService.askQuestion(this.itemId, this.newQuestion);
        // Reload questions to include the newly asked one
        this.newQuestion = "";
        await this.loadQuestions();
      } catch (err) {
        console.error("Submit question failed:", err);
        this.error = err.message || err || "Failed to submit question";
      }
    }
  }
};
</script>

<style scoped>
input[type="text"] {
  margin-right: 0.5rem;
  padding: 0.3rem;
}
button {
  padding: 0.3rem 0.6rem;
}
</style>
