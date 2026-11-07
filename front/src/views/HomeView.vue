<template>
  <BdSection class="home__title">
    <h1>
      {{ $t('home@title') }}
    </h1>
  </BdSection>

  <BdHero class="home__plants">
    <BdTile type="info" :justify="false">
      <template #media>
        <svg class="home__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      </template>
      {{ $t('home@black_interfaces_can') }}
    </BdTile>
    <BdTile type="success" :justify="false">
      <template #media>
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="home__icon">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </template>
      {{ $t('home@we_optimize_the_size_of_images') }}
    </BdTile>
    <BdTile type="warning" :justify="false">
      <template #media>
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="home__icon">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      </template>
      {{ $t('home@assets_your_browser_downloads') }}
    </BdTile>
  </BdHero>

  <BdSection v-if="websiteCreation">
    <BdButton
      type="primary"
      :to="{
        name: 'DomainSearch',
        params: { locale: $i18n.locale }
      }"
    >
      {{ $t('global@create_your_site') }}
    </BdButton>
  </BdSection>
  <BdHero>
    <BdBox
      type="transparent"
      ref="box1"
      class="home__box__vertical"
      v-element-visibility="
        function (state: boolean) {
          $animate('slide-left', state, box1)
        }
      "
    >
      <img
        class="home__hero__image"
        v-lazy="img1"
        data-srcset="@/assets/mockup-fashion.png 2x"
        alt="mockup fashion"
      />
      <h2 class="home__header2">
        {{ $t('home@header1') }}
      </h2>
    </BdBox>
  </BdHero>

  <BdHero type="info">
    <BdBox
      type="transparent"
      ref="box2"
      class="home__box__vertical"
      v-element-visibility="
        function (state: boolean) {
          $animate('slide-right', state, box2)
        }
      "
    >
      <BdBox type="transparent" class="home__box--gap">
        <img
          v-lazy="img2"
          data-srcset="@/assets/youtube-large.png 2x"
          class="home__hero__image"
          alt="youtube large"
        />
        <div class="home__box__vertical">
          <h1 class="home__header1">
            <span class="icon is-small"> <font-awesome-icon icon="quote-left" /> </span><br />
            {{ $t('home@quote_google') }}
            <br /><br />
            &mdash; Chris Banes, Google
          </h1>
          <h2 class="home__header2">
            {{ $t('home@quote_google_description') }}
          </h2>
        </div>
      </BdBox>
      <div v-if="websiteCreation">
        <BdButton
          type="primary"
          :inverted="true"
          :to="{
            name: 'DomainSearch',
            params: { locale: $i18n.locale }
          }"
        >
          {{ $t('global@start_your_site') }}
        </BdButton>
      </div>
    </BdBox>
  </BdHero>

  <BdSection v-if="websiteDiagnostic">
    <h2>
      {{ $t('home@start_your_digital') }}
    </h2>
    <BdButton type="primary" :to="{ name: 'Diagnose', params: { locale: $i18n.locale } }">
      {{ $t('global@diagnose') }}
    </BdButton>
  </BdSection>
  <BdHero v-if="websiteCreation" data-aos="fade-right">
    <BdBox class="home__box__vertical">
      <h1 class="h1 title mb-6">
        {{ $t('home@plans_title') }}
      </h1>
      <div class="has-text-left">
        <!-- <Plans @planSelected="goToBuilder()" /> -->
      </div>
      <BdButton
        type="primary"
        :to="{
          name: 'DomainSearch',
          params: { locale: $i18n.locale }
        }"
      >
        {{ $t('global@start_your_site') }}
      </BdButton>
    </BdBox>
  </BdHero>
  <BdSection class="home__contact">
    <ContactForm />
  </BdSection>
</template>

<script lang="ts" setup>
import ContactForm from '@/components/ContactForm.vue'
import { ref } from 'vue'
import { vElementVisibility } from '@vueuse/components'
import img1 from '@/assets/mockup-fashion-small.png'
import img2 from '@/assets/youtube-small.png'

const box1 = ref(null)
const box2 = ref(null)

const websiteCreation = import.meta.env.VITE_FEATURE_WEBSITECREATION_ENABLED === '1'
const websiteDiagnostic = import.meta.env.VITE_FEATURE_WEBSITEDIAGNOSTIC_ENABLED === '1'
</script>

<style lang="scss" scoped>
.home {
  &__title {
    @include font-header;
    justify-content: center;
  }

  &__header1 {
    @include font-header;
  }

  &__header2 {
    @include font-subheader;
  }

  &__icon {
    width: 50px;
  }

  &__plants {
    background-image: url('@/assets/plant-mobile.jpg');
    background-position: left bottom;
    @include font-subheader();
    margin-bottom: 0;

    @media (min-width: $breakpoint-desktop) {
      background-image: url('@/assets/plant.jpg');
    }
  }

  &__hero {
    &--info {
      background-color: $blue;
    }

    &__image {
      width: 100%;

      @media (min-width: $breakpoint-desktop) {
        width: unset;
      }
    }
  }

  &__box {
    &__vertical {
      display: flex;
      align-items: center;
      flex-direction: column;
    }
    @media (min-width: $breakpoint-desktop) {
      &--gap {
        gap: $spacing-128;
      }
    }
  }

  &__contact {
    justify-content: center;
  }
}

.section.contact {
  width: 100%;
  align-items: stretch;
}
</style>
