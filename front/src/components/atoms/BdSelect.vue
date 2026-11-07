<template>
  <div class="select">
    <label class="select__label" :for="id">{{ label }}*</label>
    <select
      :value="modelValue"
      name="country"
      class="select__select"
      @change="input"
      :class="{ 'select__select--error': !!error }"
      v-bind="$attrs"
    >
      <option value="">
        {{ placeholder }}
      </option>
      <option v-for="(country2, iso) in options" :key="iso" :value="iso">
        {{ country2 }}
      </option>
    </select>
    <p v-if="error" class="select__error">
      {{ error }}
    </p>
  </div>
</template>

<script lang="ts" setup>
const emit = defineEmits(['update:modelValue'])

defineProps<{
  id: string
  label?: string
  placeholder?: string
  error?: string
  modelValue: string
  guide?: string
  options: Record<string, string>
}>()

function input(e) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<style lang="scss" scoped>
.select {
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
  &__select {
    cursor: pointer;
    border: 1px solid $grey;
    border-radius: $spacing-4;
    background-color: $scheme-main;
    color: $scheme-invert;
    font-size: 1rem;
    line-height: 1.9;
    height: 3rem;
    text-indent: 10px;

    &--error {
      border-color: $error;
    }
  }

  &__error {
    @include font-form-error;
    margin-top: $spacing-4;
  }
}
</style>
