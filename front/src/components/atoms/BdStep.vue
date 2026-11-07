<template>
  <li class="step" :class="{ step__completed: completed, step__active: active }">
    <div class="step__marker">
      <font-awesome-icon v-if="completed" icon="check" />
    </div>
    <h3 class="step__title"><slot /></h3>
  </li>
</template>

<script lang="ts" setup>
defineProps<{
  completed: boolean
  active: boolean
}>()
</script>

<style lang="scss" scoped>
$circle-size: 28px;
$spacing: clamp(0.25rem, 2vw, 0.5rem);

.step {
  $self: &;
  display: flex;
  flex-direction: column;
  flex: 1;
  text-align: center;

  &:not(:last-child) {
    &:after {
      content: '';
      position: relative;
      top: calc($circle-size / 2);
      width: calc(100% - $circle-size - calc($spacing * 2));
      left: calc(50% + calc($circle-size / 2 + $spacing));
      height: 2px;
      background-color: $scheme-main-bis;
      order: -1;
    }
  }

  &__marker {
    width: $circle-size;
    height: $circle-size;
    border-radius: 50%;
    background-color: $scheme-main-bis;
    margin: 0 auto 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid $scheme-main-ter;
  }

  &__completed {
    cursor: pointer;
    #{ $self }__marker {
      background-color: $primary;
    }
  }

  &__active {
    #{ $self }__title {
      font-weight: bold;
    }
    #{ $self }__marker {
      border-color: $scheme-invert-bis;
    }
  }
}
</style>
