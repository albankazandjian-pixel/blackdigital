<template>
  <BdSection>
    <h1 class="about__title">
      {{ $t('home@title') }}
    </h1>
  </BdSection>
  <BdSection class="about__bios">
    <BdTile
      type="info"
      ref="tile1"
      :media="{ url: albanImg, alt: 'Alban Kazandjian' }"
      :title="`Alban Kazandjian - ${$t('about@founder')}`"
      v-element-visibility="
        function (state: boolean) {
          $animate('slide-right', state, tile1)
        }
      "
    >
      {{ $t('about@biography_alban_1') }}
      {{ $t('about@biography_alban_2') }}
      {{ $t('about@biography_alban_3') }}
    </BdTile>
    <BdTile
      type="success"
      ref="tile2"
      :media="{ url: beverlyImg, alt: 'Beverly Bueninck' }"
      :title="`Beverly Bueninck - ${$t('about@communication_specialist')}`"
      v-element-visibility="
        function (state: boolean) {
          $animate('slide-left', state, tile2)
        }
      "
    >
      {{ $t('about@biography_beverly_1') }}
      {{ $t('about@biography_beverly_2') }}
    </BdTile>
  </BdSection>
  <BdSection
    ref="section1"
    class="about__quotes"
    v-element-visibility="
      function (state: boolean) {
        $animate('slide-top', state, section1)
      }
    "
  >
    <div class="about__quote">
      <div class="about__quoteBox">
        <span class="icon">
          <font-awesome-icon icon="quote-left" size="2x" />
        </span>
        <p>
          {{ $t('home@quote_pillay_content') }}
        </p>
      </div>
      <p class="pt-4">
        <strong>&#8212; {{ $t('home@quote_pillay_title') }}</strong>
      </p>
    </div>
    <div class="about__quote">
      <div class="about__quoteBox">
        <span class="icon">
          <font-awesome-icon icon="quote-left" size="2x" />
        </span>
        <p>
          {{ $t('home@quote_knight_content') }}
        </p>
      </div>
      <p class="pt-4">
        <strong>&#8212; {{ $t('home@quote_knight_title') }}</strong>
      </p>
    </div>
    <div class="about__quote">
      <div class="about__quoteBox">
        <span class="icon">
          <font-awesome-icon icon="quote-left" size="2x" />
        </span>
        <p>
          {{ $t('home@quote_nilsson_content') }}
        </p>
      </div>
      <p class="pt-4">
        <strong>&#8212; {{ $t('home@quote_nilsson_title') }}</strong>
      </p>
    </div>
  </BdSection>
  <BdSection class="about__contact">
    <ContactForm />
  </BdSection>
</template>

<script lang="ts" setup>
import ContactForm from '../components/ContactForm.vue'
import albanImg from '@/assets/alban.png'
import beverlyImg from '@/assets/beverly.png'
import { vElementVisibility } from '@vueuse/components'
import { ref } from 'vue'

const tile1 = ref(null)
const tile2 = ref(null)
const section1 = ref(null)
</script>

<style lang="scss" scoped>
.about {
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

  &__bios {
    flex-direction: column;
    padding-top: 0;
    line-height: 1.5rem;
  }
  &__quoteBox {
    display: flex;
    border: 1px solid $grey;
    border-radius: 4px;
    background-color: $scheme-main;
    padding: 16px;
  }

  &__quotes {
    align-items: flex-start;
  }

  &__quote {
    padding: unset;
    flex-direction: column;
    align-items: flex-start;
    flex: 1;
  }

  &__contact {
    justify-content: center;
  }
}

section.contact {
  width: 100%;
  align-items: stretch;
}
</style>
