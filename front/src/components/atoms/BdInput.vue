<template>
  <div class="input">
    <label v-if="label" class="input__label" :for="id">{{ label }}*</label>
    <div class="input__container" :class="{ ['has-icons-left']: !!$slots.left }">
      <input
        :id="id"
        :value="modelValue"
        @input="input"
        class="input__input"
        :name="id"
        :type="type"
        :placeholder="placeholder"
        :class="{ 'input__input--error': !!error }"
        v-bind="$attrs"
      />
      <slot />
      <span v-if="$slots.left" class="input__icon">
        <slot name="left" />
      </span>
      <span v-if="error" class="input__icon input__icon--right">
        <font-awesome-icon icon="exclamation-triangle" />
      </span>
    </div>
    <p v-if="error" class="input__error">
      {{ error }}
    </p>
    <p v-else-if="guide" class="input__guide">
      {{ guide }}
    </p>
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
  guide?: string
}>()

function input(e) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<style lang="scss" scoped>
.input {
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

  &__input {
    flex: 1;
    border: 1px solid $grey;
    border-radius: $spacing-4;
    background-color: $scheme-main;
    color: $scheme-invert;
    font-size: 1rem;
    line-height: 1.9;
    height: 1.8em;
    padding-bottom: calc(0.5em - 1px);
    padding-left: calc(0.75em - 1px);
    padding-right: calc(0.75em - 1px);
    padding-top: calc(0.5em - 1px);
    position: relative;

    &--error {
      border-color: $error;
    }
  }

  &__error {
    @include font-form-error;
    margin-top: $spacing-4;
  }

  &__guide {
    @include font-caption;
    margin-top: $spacing-4;
  }

  &__container {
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
