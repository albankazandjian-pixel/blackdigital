<template>
  <div class="captcha">
    <label v-if="label" class="captcha__label" for="captcha">{{ label }}*</label>
    <div class="captcha__container">
      <span id="captchaImg" style="width: 150px" />
      <BdInput
        :id="id + 'Code'"
        :modelValue="modelValue"
        @update:modelValue="input"
        type="text"
        name="captcha"
        size="4"
        maxlength="4"
        placeholder="Code"
        style="width: 200px"
        :error="error"
      />
    </div>
    <span class="captcha__help">{{ $t('form@code_guideline') }}</span>
  </div>
</template>

<script lang="ts" setup>
const emit = defineEmits(['update:modelValue'])

defineProps<{
  id: string
  type?: 'text'
  label?: string
  placeholder?: string
  error?: string
  modelValue: string
  pattern?: string
}>()

function input(value: string) {
  emit('update:modelValue', value)
}
</script>

<style lang="scss" scoped>
.captcha {
  display: flex;
  flex-direction: column;
  align-items: stretch;

  &:not(:last-child) {
    margin-bottom: 0.75rem;
  }

  &__label {
    font-weight: 700;

    &:not(:last-child) {
      margin-bottom: 0.5em;
    }
  }

  &__container {
    display: flex;
    flex-direction: column;
    gap: $spacing-8;
    @media (min-width: $breakpoint-desktop) {
      flex-direction: unset;
      align-items: center;
    }
  }

  &__help {
    @include font-caption;
  }
}
</style>
