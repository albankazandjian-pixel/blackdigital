<template>
  <CommonLayout>
    <template #header>
      <input type="checkbox" name="" id="menu" class="defaultLayout__menu__checkbox" />

      <button class="defaultLayout__menu__burger">
        <span class="defaultLayout__menu__burger__line1"></span>
        <span class="defaultLayout__menu__burger__line2"></span>
        <span class="defaultLayout__menu__burger__line3"></span>
      </button>

      <ul class="defaultLayout__menu__items">
        <li class="defaultLayout__menu__item">
          <RouterLink :to="{ name: 'Home', params: { locale: $i18n.locale } }">{{
            $t('global@home')
          }}</RouterLink>
        </li>
        <li v-if="websiteDiagnostic" class="defaultLayout__menu__item">
          <RouterLink
            :to="{
              name: 'Diagnose',
              params: { locale: $i18n.locale }
            }"
            >{{ $t('global@diagnose') }}</RouterLink
          >
        </li>
        <li class="defaultLayout__menu__item">
          <RouterLink
            :to="{
              name: 'Portfolio',
              params: { locale: $i18n.locale }
            }"
            >{{ $t('global@portfolio') }}</RouterLink
          >
        </li>
        <li class="defaultLayout__menu__item">
          <RouterLink :to="{ name: 'About', params: { locale: $i18n.locale } }">{{
            $t('global@about_us')
          }}</RouterLink>
        </li>
        <li>
          <div class="defaultLayout__menu__darkmode">
            <bd-switch
              :modelValue="store.darkMode"
              @update:modelValue="($event) => (store.darkMode = $event)"
              id="darkmode"
              name="darkmode"
            >
              <font-awesome-icon icon="moon" />
            </bd-switch>
          </div>
        </li>
        <li class="defaultLayout__menu" v-if="websiteCreation">
          <BdButton
            type="primary"
            :to="{
              name: 'DomainSearch',
              params: { locale: $i18n.locale }
            }"
            size="small"
            class="defaultLayout__menu__button"
          >
            <strong>{{ $t('global@create_a_site') }}</strong>
          </BdButton>
        </li>
        <li v-if="showLogin">
          <BdButton
            :to="{
              name: 'Login',
              params: { locale: $i18n.locale }
            }"
            icon="user"
            size="small"
          >
            <span>{{ $t('global@login') }}</span>
          </BdButton>
        </li>
        <li v-if="showUserDropDown" class="buttons">
          <BdButtonDropDown>
            <span class="icon">
              <font-awesome-icon icon="user" />
            </span>
            <template #links>
              <router-link
                :to="{
                  name: 'Dashboard',
                  params: { locale: $i18n.locale }
                }"
              >
                {{ $t('global@dashboard') }}
              </router-link>
              <a @click="logout">
                {{ $t('global@logout') }}
              </a>
            </template>
          </BdButtonDropDown>
        </li>
      </ul>
    </template>

    <slot />

    <BdConsent />

    <template #footer>
      Black Digital SAS<br />
      39 rue Henri Heine, 75016 Paris<br />
      <img height="12" width="106" src="@/assets/phone.png" alt="phone" />
      © 2024 Copyright Black Digital<br />
      <nav>
        <router-link :to="{ name: 'Terms', params: { locale: $i18n.locale } }">
          {{ $t('global@terms_of_use') }}
        </router-link>
      </nav>
    </template>
  </CommonLayout>
</template>

<script lang="ts" setup>
import { userStore } from '@/stores/user'
import { computed } from 'vue'

const websiteCreation = import.meta.env.VITE_FEATURE_WEBSITECREATION_ENABLED === '1'
const websiteDiagnostic = import.meta.env.VITE_FEATURE_WEBSITEDIAGNOSTIC_ENABLED === '1'
const dashboard = import.meta.env.VITE_FEATURE_DASHBOARD_ENABLED === '1'

const store = userStore()

const showLogin = computed(() => dashboard && !store.isLoggedIn)

const showUserDropDown = computed(() => dashboard && store.isLoggedIn)

const logout = async () => {
  await store.logout()
}
</script>

<style lang="scss" scoped>
.defaultLayout {
  $self: &;

  &__menu {
    &__items {
      display: none;
      flex-direction: column;
      background: $scheme-main;
      height: 100vh;
      max-width: 300px;
      transform: translate(160%);
      align-items: flex-start;
      position: absolute;
      top: 0px;
      right: 0px;
      padding: 100px 30px;
      transition: transform 0.5s ease-in-out;
      box-shadow: -5px 0px 10px 0px #aaa;
      gap: 20px;
      z-index: 1;

      @media (min-width: $breakpoint-desktop) {
        display: flex;
        align-items: center;
        list-style: none;
        font-size: 15px 15px;
        max-width: unset;
        top: unset;
        right: unset;
        flex-direction: row;
        position: static;
        transform: unset;
        box-shadow: unset;
        height: unset;
        padding: unset;
      }
    }

    &__item {
      a {
        color: $scheme-invert;
        text-decoration: none;
        padding: 10px;
        &:hover,
        &:focus {
          border-radius: 5px;
          background-color: $scheme-main-bis;
        }
        @media (min-width: $breakpoint-desktop) {
          padding: 16px;
        }
      }
    }

    :deep(.bdButton).defaultLayout__menu__button {
      padding: 20px;
    }

    &__checkbox {
      position: absolute;
      display: block;
      height: 32px;
      width: 32px;
      top: 12px;
      right: 14px;
      z-index: 5;
      opacity: 0;

      @media (min-width: $breakpoint-desktop) {
        display: none;
      }

      &:checked {
        ~ #{ $self }__menu__burger {
          #{ $self }__menu__burger__line1 {
            transform: rotate(35deg);
          }
          #{ $self }__menu__burger__line2 {
            transform: scaleY(0);
          }
          #{ $self }__menu__burger__line3 {
            transform: rotate(-35deg);
          }
        }

        ~ #{ $self }__menu__items {
          display: flex;
          transform: translateX(0);
        }
      }
    }

    &__burger {
      height: 23px;
      width: 35px;
      border: 0;
      background-color: transparent;
      z-index: 2;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 0;

      @media (min-width: $breakpoint-desktop) {
        display: none;
      }

      &__line1,
      &__line2,
      &__line3 {
        display: block;
        height: 4px;
        width: 100%;
        border-radius: 10px;
        background: $scheme-invert;
      }

      &__line1 {
        transform-origin: 0% 0%;
        transition: transform 0.4s ease-in-out;
      }

      &__line2 {
        transition: transform 0.2s ease-in-out;
      }

      &__line3 {
        transform-origin: 0% 100%;
        transition: transform 0.4s ease-in-out;
      }
    }
  }
}
</style>
