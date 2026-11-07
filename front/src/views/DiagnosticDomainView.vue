<template>
  <BdSection class="diagnostic">
    <h1 class="diagnostic__title">{{ hostname }}</h1>
    <ScoreCards
      v-if="website"
      :score="{
        brightness: website.score.brightness,
        size: website.score.size,
        geo: website.score.geo
      }"
    />
  </BdSection>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import ScoreCards from '@/components/ScoreCards.vue'
import { diagnoseStore } from '@/stores/diagnose'

const route = useRoute()
const hostname = route.params.hostname as string

const store = diagnoseStore()

const website = ref<WebsiteDiagnostic | null>(null)

onMounted(async () => {
  const res = await store.fetchWebsite(hostname)
  if (res) {
    website.value = res
  }
})
</script>

<style lang="scss" scoped>
.diagnostic {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;

  &__title {
    @include font-header;
    margin-bottom: 20px;
  }
}
</style>
