<template>
  <div class="logo">
    <RouterLink :to="{ name: 'Home', params: { locale: $i18n.locale } }" class="logo__link">
      <img class="logo__logo" src="@/assets/logo.png" srcset="@/assets/logo.png 2x" alt="logo" />
      Black Digital
    </RouterLink>
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.logo {
  font-size: 32px;
  display: flex;
  align-items: center;
  font-weight: 700;
  padding: 10px 10px 10px 0;
  white-space: nowrap;

  &__link {
    text-decoration: none;
    display: flex;
    align-items: center;
  }

  &__logo {
    width: 32px;
    margin-right: $spacing-8;
    @media (min-width: $breakpoint-desktop) {
      margin-right: $spacing-24;
    }
  }
}
</style>
