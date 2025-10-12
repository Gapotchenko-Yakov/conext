<template>
  <div class="page">Profile Page for ID = {{ id }}</div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

const id = route.params.id;
</script>

<style scoped></style>
