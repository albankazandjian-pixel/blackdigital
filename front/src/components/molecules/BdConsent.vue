<template>
  <BdBox v-if="hasGivenConsent === null" class="consent">
    <div>
      {{ $t('global@rgpd_msg') }}
    </div>
    <div class="consent__buttons">
      <BdButton type="primary" size="small" @click="consent(true)">{{
        $t('global@rgpd_accept')
      }}</BdButton>
      <BdButton size="small" @click="consent(false)">{{ $t('global@rgpd_decline') }}</BdButton>
    </div>
  </BdBox>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { userStore } from '@/stores/user'

const store = userStore()
const { hasGivenConsent } = storeToRefs(userStore())

function consent(giveConsent: boolean) {
  if (giveConsent) {
    store.giveConsent()
  } else {
    store.hasGivenConsent = false
  }
}
</script>

<style lang="scss" scoped>
.consent {
  position: fixed;
  bottom: 0;
  width: 100%;
  border-top: 1px solid $scheme-main-ter;
  background-color: $scheme-main-bis;
  justify-content: center;
  display: flex;
  flex-direction: column;
  align-items: center;

  &__buttons {
    display: flex;
    gap: $spacing-8;
  }
}
</style>
