<!--
  Root application layout component.
  Sets up navigation and displays routed views.
-->

<script setup>
import { RouterLink, RouterView } from "vue-router";
import { useDataStore } from "./stores/counter";
import { onMounted } from "vue";

const dataStore = useDataStore(); // Initialize store

// Preload categories when the app starts
onMounted(() => {
  dataStore.getCategories();
});
</script>

<template>
  <!-- Main navigation -->
  <header>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/reserve">Reserve Questions</RouterLink>
    </nav>
  </header>

  <!-- Routed page content -->
  <main class="b">
    <RouterView />
  </main>
</template>
