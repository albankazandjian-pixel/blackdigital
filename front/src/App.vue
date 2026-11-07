<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>

<script lang="ts" setup>
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

const layout = computed(() => {
  return (route.meta.layout ?? 'default') + '-layout'
})
</script>

<style lang="scss">
@import '@/assets/_reset.scss';
@import '@/assets/_theme.scss';
</style>
