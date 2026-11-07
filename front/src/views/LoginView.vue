<template>
  <BdSection class="login">
    <BdBox class="login__stretch">
      <LoginForm />
    </BdBox>
    <h2 v-if="userCreation" class="login__divider">
      {{ $t('login@new_to_blackdigital') }}
    </h2>
    <BdButton
      v-if="userCreation"
      class="login__create"
      :to="{
        name: 'Register',
        params: { locale: $i18n.locale },
        query: { returnUrl: $route.query.returnUrl }
      }"
    >
      {{ $t('form@create_your_account') }}
    </BdButton>
    <div v-if="server">{{ server }}</div>
  </BdSection>
</template>

<script lang="ts" setup>
import LoginForm from '@/components/LoginForm.vue'
const userCreation = import.meta.env.VITE_FEATURE_USERCREATION_ENABLED === '1'

let server = ''
</script>

<style lang="scss" scoped>
.login {
  display: flex;
  flex-direction: column;
  max-width: 480px;

  &__stretch {
    flex-direction: column;
    align-items: stretch;
  }

  &__divider {
    overflow: hidden;
    text-align: center;
    margin: 20px 0;
    &:before,
    &:after {
      background-color: $scheme-invert;
      content: '';
      display: inline-block;
      height: 1px;
      position: relative;
      vertical-align: middle;
      width: 50%;
    }
    &:before {
      right: 0.5em;
      margin-left: -50%;
    }
    &:after {
      left: 0.5em;
      margin-right: -50%;
    }
  }

  &__create {
    align-self: stretch;
  }
}
</style>
