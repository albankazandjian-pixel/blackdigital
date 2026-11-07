<template>
  <div class="buttonDropDown">
    <BdButton class="buttonDropDown__button"><slot /></BdButton>
    <div class="buttonDropDown__content">
      <slot name="links" />
    </div>
  </div>
</template>

<style lang="scss">
.buttonDropDown {
  position: relative;
  display: inline-block;

  &__content {
    display: none;
    position: absolute;
    background-color: $scheme-main;
    min-width: 160px;
    border: 1px solid $scheme-main-ter;
    border-radius: $spacing-4;
    box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
    z-index: 1;
    @include font-default();
    white-space: nowrap;

    a {
      color: $scheme-invert;
      padding: $spacing-16;
      text-decoration: none;
      display: block;

      &:hover {
        background-color: $scheme-main-ter;
      }
    }
  }

  &:hover &__content {
    display: block;
  }
}
</style>
