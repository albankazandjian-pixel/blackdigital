<template>
  <div ref="body" class="commonLayout__body" :theme="themeName">
    <header class="commonLayout__header">
      <nav class="commonLayout__menu">
        <BdLogo />

        <slot name="header" />
      </nav>
    </header>
    <transition name="commonLayout__fade" mode="out-in">
      <div class="commonLayout__content" :key="route.name?.toString()">
        <slot />
      </div>
    </transition>
    <footer class="commonLayout__footer">
      <slot name="footer" />

      <transition name="commonLayout__fade" mode="out-in">
        <font-awesome-layers class="fa-3x commonLayout__goToTop" v-show="y > 500" @click="toTop">
          <font-awesome-icon icon="circle" class="commonLayout__goToTop__circle" />
          <font-awesome-icon
            icon="angle-up"
            transform="shrink-6"
            class="commonLayout__goToTop__angle"
          />
        </font-awesome-layers>
      </transition>
    </footer>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { userStore } from '@/stores/user'
import { useWindowScroll } from '@vueuse/core'

const { y } = useWindowScroll()
const storeUser = userStore()

const route = useRoute()

const themeName = computed(() => {
  return storeUser.darkMode ? 'dark' : 'light'
})

const toTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>

<style lang="scss" scoped>
.commonLayout {
  $self: &;

  &__body {
    &[theme='light'] {
      --scheme-main: hsl(0, 0%, 100%);
      --scheme-main-bis: hsl(0, 0%, 92%);
      --scheme-main-ter: hsl(0, 0%, 80%);
      --scheme-invert: hsl(0, 0%, 4%);
      --scheme-invert-bis: hsl(0, 0%, 21%);
      --yellow: hsla(48, 100%, 50%, 0.9);
      --green: hsla(141, 53%, 50%, 0.9);
      --blue: hsla(204, 71%, 50%, 0.9);
      --shadow: hsla(0, 0%, 4%, 0.1);
    }

    &[theme='dark'] {
      --scheme-main: hsl(0, 0%, 7%);
      --scheme-main-bis: hsl(60, 3%, 21%);
      --scheme-main-ter: hsl(60, 3%, 35%);
      --scheme-invert: hsl(0, 0%, 100%);
      --scheme-invert-bis: hsl(0, 0%, 91%);
      --yellow: hsla(48, 100%, 30%, 0.9);
      --green: hsla(141, 53%, 30%, 0.9);
      --blue: hsla(204, 71%, 30%, 0.9);
      --shadow: hsla(0, 0%, 100%, 0.2);
    }

    display: flex;
    flex-direction: column;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%23818181' fill-opacity='0.4' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E");
    font-family: 'Roboto', sans-serif;
    font-size: 18px;
    font-weight: 400;
    background-color: $scheme-main;
    color: $scheme-invert;
  }

  &__header {
    border-bottom: 1px solid $scheme-main-ter;
    display: flex;
    justify-content: center;
    height: 60px;
    box-shadow: 0px -5px 20px 0px var(--shadow);
    background-color: $scheme-main;

    @media (min-width: $breakpoint-desktop) {
      height: 100px;
    }
  }

  &__menu {
    display: flex;
    width: $max-content-width;
    justify-content: space-between;
    align-items: center;
    padding: 0 $spacing-16;
    @media (min-width: $breakpoint-desktop) {
      justify-content: space-between;
    }
  }

  &__content {
    min-height: 500px;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
  }

  &__footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-8;
    justify-content: center;
    text-align: center;
    background-color: $scheme-main;
    line-height: 1.5;
  }

  &__fade {
    &-enter-active,
    &-leave-active {
      transition: opacity 0.4s ease;
    }

    &-enter-from,
    &-leave-to {
      opacity: 0;
    }
  }

  &__goToTop {
    position: fixed;
    bottom: $spacing-16;
    right: $spacing-16;
    cursor: pointer;

    @media (min-width: $breakpoint-desktop) {
      bottom: $spacing-32;
      right: $spacing-32;
    }

    &__circle {
      color: $scheme-main-bis;
    }

    &__angle {
      color: $scheme-invert-bis;
    }
  }
}
</style>
