<template>
  <div class="radio">
    <label class="radio__label" for="company">{{ label }}*</label>
    <div class="radio__control">
      <label
        v-for="(value, key) in options"
        :key="key"
        class="radio__container"
        :class="{ radio__container__icon: typeof value !== 'string' }"
      >
        <input
          :value="key"
          type="radio"
          :name="name"
          :checked="key === modelValue"
          @change="input"
          class="radio__radio"
        />
        <template v-if="typeof value === 'string'">{{ value }}</template>
        <template v-else>
          <div class="radio__content">
            <font-awesome-icon :icon="value.icon" size="lg" />
            {{ value.value }}
          </div>
        </template>
      </label>
    </div>
    <p v-if="error" class="help is-danger">
      {{ error }}
    </p>
  </div>
</template>

<script lang="ts" setup>
const emit = defineEmits(['update:modelValue'])

defineProps<{
  name: string
  label?: string
  placeholder?: string
  error?: string
  modelValue: string
  options: Record<string, string | { value: string; icon: string }>
}>()

function input(e) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<style lang="scss" scoped>
.radio {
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

  &__control {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-16;
  }

  &__container {
    display: flex;
    align-items: center;
    gap: $spacing-8;
    cursor: pointer;

    &__icon {
      flex-direction: column;
      .radio__radio {
        align-self: flex-start;
      }
    }
  }

  &__radio {
    position: relative;
    cursor: pointer;

    &:before {
      transition: transform 0.4s cubic-bezier(0.45, 1.8, 0.5, 0.75);
      transform: scale(0, 0);

      content: '';

      position: absolute;
      top: 1px;
      left: 1px;
      z-index: 1;

      width: 10px;
      height: 10px;

      background: $scheme-invert;

      border-radius: 50%;
    }

    &:checked {
      &:before {
        transform: scale(1, 1);
      }
    }

    &:after {
      content: '';

      position: absolute;
      top: -4px;
      left: -4px;

      width: 1rem;
      height: 1rem;

      background: $scheme-main;

      border: 2px solid $scheme-invert;
      border-radius: 50%;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-4;
  }
}
</style>
