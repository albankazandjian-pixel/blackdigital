<template>
  <RouterView />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const locale = route.params.locale // read parameter id (it is reactive)
const i18n = useI18n()

i18n.locale.value = locale as string
</script>
