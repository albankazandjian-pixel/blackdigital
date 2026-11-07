<template>
  <BdSection class="thankYou">
    <h1 class="thankYou__title">
      {{ $t('thankyou@title') }}
    </h1>
    <p>{{ $t('thankyou@description') }}</p>
  </BdSection>
</template>

<script lang="ts" setup>
import BdSection from '@/components/atoms/BdSection.vue'
import { userStore } from '@/stores/user'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const storeUser = userStore()
const router = useRouter()

onMounted(async () => {
  const { orders } = await storeUser.getUser()

  if (!orders.length) {
    router.push({ name: 'Home' })
  }
})
</script>

<style lang="scss" scoped>
.thankYou {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;

  &__title {
    @include font-header();
  }
}
</style>
