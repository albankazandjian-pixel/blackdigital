<template>
  <BdSection class="notFound">
    <div class="notFound__container">
      <h1 class="notFound__title">{{ $t('global@page_not_found_title') }}</h1>
      <h2 class="notFound__subtitle">{{ $t('global@page_not_found_subtitle') }}</h2>
    </div>
  </BdSection>
</template>

<style lang="scss" scoped>
.notFound {
  &__container {
    display: flex;
    flex-direction: column;
    gap: $spacing-24;
  }
  &__title {
    @include font-header;
    justify-content: center;
  }

  &__subtitle {
    @include font-subheader;
    justify-content: center;
  }
}
</style>
