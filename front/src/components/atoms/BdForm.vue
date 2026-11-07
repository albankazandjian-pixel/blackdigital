<template>
  <form v-if="!modelValue" class="form" @submit.prevent="emit('submit')">
    <h1 v-if="title" class="form__title">
      {{ title }}
    </h1>
    <h2 v-if="subTitle" class="form__subtitle">
      {{ subTitle }}
    </h2>
    <slot />
    <div v-if="error" class="form__error">{{ error }}</div>
  </form>
  <div v-else class="form__success">
    <slot name="success" />
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  title?: string
  subTitle?: string
  modelValue: boolean
  error?: string
}>()

const emit = defineEmits(['submit'])
</script>
<style lang="scss" scoped>
.form {
  display: flex;
  flex-direction: column;

  &__title {
    @include font-header;
    margin-bottom: 20px;
  }

  &__subtitle {
    @include font-subheader;
    margin-bottom: 20px;
  }

  &__error {
    @include font-form-error;
  }
}
</style>
