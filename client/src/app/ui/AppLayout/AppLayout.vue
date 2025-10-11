<template>
  <div class="layout">
    <app-header class="red" />
    <div class="content">
      <app-sidebar class="sidebar blue" />
      <router-view class="outlet green" />
      <app-right-panel class="right-panel yellow" />
    </div>
    <app-footer class="orange" />
  </div>
</template>

<script setup lang="ts">
import { AppFooter, AppHeader, AppRightPanel, AppSidebar } from '@/widgets/layout';
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.content {
  display: flex;
  flex-grow: 1;
  flex-direction: row;
  margin: 1rem 0;
  padding: 0 1rem;
  gap: 1rem;
}
.outlet {
  display: flex;
  flex-grow: 1;
}
.sidebar {
  min-width: 240px;
}
.right-panel {
  min-width: 240px;
}
.red {
  background-color: rgba(230, 50, 50, 0.3);
}
.blue {
  background-color: rgba(46, 131, 228, 0.3);
}
.green {
  background-color: rgba(50, 230, 50, 0.3);
}
.yellow {
  background-color: rgba(247, 211, 34, 0.3);
}
.orange {
  background-color: rgba(218, 124, 24, 0.3);
}
</style>
