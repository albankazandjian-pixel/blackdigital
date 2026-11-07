<template>
  <div class="scoreCards">
    <BdCard
      :title="`${score.brightness}%`"
      :value="score.brightness"
      :type="score.brightness > threshold.brightness ? 'success' : 'alert'"
    >
      <template #header>
        <div class="scoreCards__card__header">
          <svg
            class="scoreCards__card__image"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
          <div class="scoreCards__card__data">
            <h2 class="scoreCards__card__title">{{ score.brightness }}%</h2>
            <progress
              v-if="score.brightness"
              class="scoreCards__card__progress"
              max="100"
              :value="score.brightness"
            >
              {{ score.brightness }}
            </progress>
          </div>
        </div>
      </template>
      <template v-if="score.brightness > threshold.brightness">
        {{ $t('diagnose@darkness_score_success') }}
      </template>
      <template v-else>
        {{
          $t('diagnose@darkness_score_failure', {
            threshold: threshold.brightness
          })
        }}
      </template>
    </BdCard>
    <BdCard :type="score.size <= threshold.size ? 'success' : 'alert'">
      <template #header>
        <div class="scoreCards__card__header">
          <svg
            class="scoreCards__card__image"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
            />
          </svg>
          <div class="scoreCards__card__data">
            <h2 class="scoreCards__card__title">
              <i18n-n :value="score.size" /> {{ $t('global@size_unit') }}
            </h2>
            <progress
              v-if="score.size"
              class="scoreCards__card__progress"
              :max="2000"
              :value="score.size"
            >
              {{ score.size }}
            </progress>
          </div>
        </div>
      </template>
      <template v-if="score.size <= threshold.size">
        {{ $t('diagnose@lightweight_score_success') }}
      </template>
      <template v-else>
        {{
          $t('diagnose@lightweight_score_failure', {
            threshold: threshold.size
          })
        }}
      </template>
    </BdCard>
    <BdCard :type="score.geo == 'FR' ? 'success' : 'alert'">
      <template #header>
        <div class="scoreCards__card__header">
          <svg
            class="scoreCards__card__image"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div class="scoreCards__card__data">
            <h2 class="scoreCards__card__title">
              {{ $t(`iso3136.${score.geo}`) }}
            </h2>
            <progress
              v-if="score.geo"
              class="scoreCards__card__progress"
              max="1"
              :value="score.geo == 'FR' ? 1 : 0"
            >
              {{ $t(`iso3136.${score.geo}`) }}
            </progress>
          </div>
        </div>
      </template>
      <template v-if="score.geo === 'FR'">
        {{ $t('diagnose@geo_score_success') }}
      </template>
      <template v-else>
        {{ $t('diagnose@geo_score_failure') }}
      </template>
    </BdCard>
  </div>
</template>

<script lang="ts" setup>
type Score = {
  size: number
  brightness: number
  geo: string
}

const threshold = { brightness: 80, size: 1000 }

defineProps<{
  score: Score
}>()
</script>

<style lang="scss" scoped>
.scoreCards {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: $spacing-32;

  @media (min-width: $breakpoint-desktop) {
    flex-direction: unset;
  }

  &__card {
    &__header {
      display: flex;
      gap: $spacing-16;
    }

    &__image {
      width: 64px;
      height: 64px;
    }

    &__title {
      @include font-header;
    }
  }
}
</style>
