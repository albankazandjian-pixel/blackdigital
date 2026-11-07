<template>
  <BdSection class="portfolio">
    <BdBox
      ref="box1"
      type="success"
      data-aos="fade-left"
      class="portfolio__box1"
      v-element-visibility="
        function (state: boolean) {
          $animate('slide-left', state, box1)
        }
      "
    >
      <figure class="portfolio__box1__media">
        <img src="@/assets/mockup-cac.png" class="portfolio__box1__image" />
      </figure>
      <div class="portfolio__box1__content">
        <h1 class="portfolio__title">
          {{ $t('portfolio@christineargilletcollection') }}
        </h1>
        <p>
          {{ $t('portfolio@christineargilletcollection_desc') }}
        </p>
        <BdButton href="https://christineargilletcollection.com">
          {{ $t('global@view_the_website') }}
        </BdButton>
      </div>
    </BdBox>
  </BdSection>

  <BdSection data-aos="fade-right">
    <BdBox type="info" class="portfolio__box2">
      <figure class="portfolio__box2__media">
        <img src="@/assets/vivezclichy.png" />
      </figure>
      <div class="portfolio__box2__content">
        {{ $t('portfolio@vivezclichy') }}
      </div>
    </BdBox>
    <BdBox type="warning" class="portfolio__box3">
      <figure class="portfolio__box3__media">
        <img src="@/assets/newcars.png" />
      </figure>
      <div class="portfolio__box3__content">
        {{ $t('portfolio@newcars') }}
      </div>
    </BdBox>
  </BdSection>
  <BdSection class="portfolio__contact">
    <ContactForm />
  </BdSection>
</template>

<script lang="ts" setup>
import ContactForm from '../components/ContactForm.vue'
import { vElementVisibility } from '@vueuse/components'
</script>

<style lang="scss" scoped>
.portfolio {
  &__title {
    @include font-header;
  }

  &__box1 {
    display: flex;
    align-items: center;

    &__content {
      flex-grow: 1;
      flex-basis: 0;
      // min-width: 300px;
    }
    &__media {
      flex-grow: 2;
      flex-basis: 0;
    }

    &__image {
      width: 100%;
    }
  }

  &__box2,
  &__box3 {
    display: flex;
    gap: $spacing-16;
    align-items: center;
    flex-direction: column;

    &__media {
      background-color: black;
      width: $spacing-128;
      height: $spacing-128;
      padding: 8px;
      border-radius: 3px;
      display: flex;
      align-items: center;

      img {
        flex-basis: 0;
        width: 100%;
      }
    }

    &__content {
      flex-grow: 1;
    }
  }

  &__box3 {
    &__media {
      background-color: white;
    }
  }

  &__contact {
    justify-content: center;
  }
}
</style>
