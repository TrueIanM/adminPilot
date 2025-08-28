<template>
  <div>
    <!-- Display section title based on the "minor" prop -->
    <h1>{{ minor.toUpperCase() }}</h1>

    <!-- Test button to trigger store function -->
    <button @click="testStore">Call Function</button>

    <!-- Table displaying topic data -->
    <table>
      <thead>
        <tr>
          <th>name</th>
          <th>Short name</th>
          <th>actions</th>
        </tr>
      </thead>
      <tbody>
        <!-- Render a MinorComponent for each topic in topicArray -->
        <MinorComponent
          v-for="(topic, index) in topicArray"
          :item="topic"
          :type="minor"
          :key="topic.ID"
          :index="index"
        />
      </tbody>
    </table>
  </div>
</template>

<script>
import { useDataStore } from "../stores/counter";
import MinorComponent from "./MinorComponent.vue";

export default {
  // Component setup
  setup() {
    // Access shared state using Pinia store
    let dataStore = useDataStore();
    return { dataStore };
  },

  computed: {
    // Dynamically fetch array of topics based on "minor" prop
    topicArray() {
      return this.dataStore.$state[this.minor];
    },
  },

  // Register child components
  components: { MinorComponent },

  props: { minor: String },
};
</script>
