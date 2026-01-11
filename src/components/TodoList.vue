<template>
    <div>
        <h2>ToDoList</h2>

        <form @submit.prevent="handleSubmit">
            <input
                type="text"
                v-model="newItem"
                placeholder="Add a todo"
            />
            <button>Add</button>
        </form>

        <ul>
            <li v-for="(item, index) in todo_list" :key="index">
                <span v-if="editIndex !== index">
                    {{ item }}
                </span>

                <input
                    v-else
                    type="text"
                    v-model="editText"
                />

                <button @click="deleteItem(index)">Delete</button>

                <button v-if="editIndex !== index"
                        @click="startEdit(index, item)">
                    Edit
                </button>

                <button v-else
                        @click="saveEdit(index)">
                    Save
                </button>
            </li>
        </ul>
    </div>
</template>

<script>
export default {
    name: "TodoList",
    data() {
        return {
            newItem: "",
            todo_list: [],
            editIndex: null,
            editText: ""
        }
    },
    methods: {
        handleSubmit() {
            if (!this.newItem.trim()) return

            this.todo_list.push(this.newItem)
            this.newItem = ""
        },

        deleteItem(index) {
            this.todo_list.splice(index, 1)
        },

        startEdit(index, item) {
            this.editIndex = index
            this.editText = item
        },

        saveEdit(index) {
            if (!this.editText.trim()) return

            this.todo_list[index] = this.editText
            this.editIndex = null
            this.editText = ""
        }
    }
}
</script>
