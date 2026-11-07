<template>
  <div class="textarea">
    <label class="textarea__label" :for="id">{{ label }}*</label>
    <div class="control has-icons-right">
      <textarea
        :id="id"
        :value="modelValue"
        @input="input"
        class="textarea__textarea"
        :placeholder="placeholder"
        :class="{ 'textarea__textarea--error': error }"
        v-bind="$attrs"
      />
      <span v-if="error" class="textarea__icon textarea__icon--right">
        <i class="exclamation-triangle" />
      </span>
    </div>
    <p v-if="error" class="textarea__error">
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
}>()

function input(e) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<style lang="scss" scoped>
.textarea {
  display: flex;
  flex-direction: column;

  &:not(:last-child) {
    margin-bottom: 0.75rem;
  }

  &__label {
    font-weight: 700;

    &:not(:last-child) {
      margin-bottom: 0.5em;
    }
  }

  &__textarea {
    flex: 1;
    border: 1px solid $grey;
    border-radius: 4px;
    background-color: $scheme-main;
    color: $scheme-invert;
    font-size: 1rem;
    line-height: 1.9;
    height: 1.8em;
    padding-bottom: calc(0.5em - 1px);
    padding-left: calc(0.75em - 1px);
    padding-right: calc(0.75em - 1px);
    padding-top: calc(0.5em - 1px);
    max-height: 40em;
    min-height: 8em;

    &--error {
      border-color: $error;
    }
  }

  &__error {
    @include font-form-error;
    margin-top: $spacing-4;
  }

  .control {
    display: flex;
    flex-direction: column;
    position: relative;
    justify-content: space-between;
    gap: 5px;

    &.has-icons-left {
      .input__input {
        padding-left: 2.5em;
      }
    }

    &.has-icons-right {
      .input__input {
        padding-right: 2.5em;
      }
    }
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: $grey;
    height: 2.5em;
    position: absolute;
    top: 0;
    width: 2.5em;

    &--right {
      align-self: flex-end;
    }
  }
}
</style>
