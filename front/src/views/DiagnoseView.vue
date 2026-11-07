<template>
  <BdSection>
    <BdForm
      :title="t('diagnose@guideline')"
      :modelValue="false"
      :error="serverError"
      @submit="checkForm"
    >
      <BdInput
        id="url"
        v-model="fields.url.value"
        name="url"
        type="url"
        placeholder="http://"
        :error="msg.url"
        @update:modelValue="updateModel('url', $event)"
      />
      <BdCaptcha
        id="captcha"
        label="Verification"
        v-model="fields.captcha.value"
        :error="msg.captcha"
        @update:modelValue="updateModel('captcha', $event)"
      />
      <BdButton type="primary" :disabled="isLoading" :is-loading="isLoading">
        {{ $t('global@test') }}
      </BdButton>
    </BdForm>
  </BdSection>
  <BdSection v-if="score.geo" class="diagnose__results">
    <h1 class="diagnose__title">
      {{ $t('diagnose@resultats') }}
    </h1>
    <div class="diagnose__rows">
      <ScoreCards :score="score" />

      <div v-if="needsImprovements">
        <BdTile>
          <template #media>
            <svg
              class="diagnose__card__image"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </template>
          {{ $t('diagnose@contact') }}
        </BdTile>
      </div>
    </div>
  </BdSection>
  <BdSection v-if="needsImprovements" class="diagnose__contact">
    <ContactForm />
  </BdSection>
  <BdSection class="diagnose__ranking">
    <h2 class="diagnose__ranking__title">{{ $t('diagnose@ranking') }}</h2>
    <table class="diagnose__ranking__table">
      <thead>
        <tr>
          <th>{{ $t('global@domain') }}</th>
          <th>{{ $t('diagnostic@darkness') }}</th>
          <th>{{ $t('diagnostic@weight') }}</th>
          <th>{{ $t('diagnostic@location') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="website in websites" v-bind:key="website.hostname">
          <td>
            <router-link
              :to="{
                name: 'Domain Diagnostic',
                params: { hostname: website.hostname, locale: $i18n.locale }
              }"
            >
              {{ website.hostname }}
            </router-link>
          </td>
          <td :style="darknessBackground(website.score.brightness, 100)">
            {{ website.score.brightness }}
          </td>
          <td :style="weightBackground(website.score.size)">{{ website.score.size }}</td>
          <td :style="geoBackground(website.score.geo)">{{ getCountryName(website.score.geo) }}</td>
        </tr>
      </tbody>
    </table>
  </BdSection>
</template>

<script lang="ts" setup>
import ContactForm from '@/components/ContactForm.vue'
import {
  handleError,
  type ErrorMessages,
  type Fields,
  validateForm
} from '@/helpers/useFormValidation'
import { diagnoseStore } from '@/stores/diagnose'
import { userStore } from '@/stores/user'
import { onMounted, ref, computed } from 'vue'
import { getEuropeIsoCodes } from '@/helpers/geo'
import { useI18n } from 'vue-i18n'
import ScoreCards from '@/components/ScoreCards.vue'

const storeUser = userStore()
const storeDiagnose = diagnoseStore()

const isLoading = ref(false)

type Score = {
  size: number
  brightness: number
  geo: string
}

const msg = ref<ErrorMessages>({})

const fields = ref<Fields>({
  url: { value: 'http://' },
  captcha: { value: '' }
})

const success = ref(false)
const serverError = ref('')

const websites = ref<WebsiteDiagnostic[]>([])

const score = ref<Score>({
  size: 0,
  brightness: 0,
  geo: ''
})

const { t } = useI18n({ useScope: 'global' })

const getCountryName = (iso: string) => {
  return t(`iso3136.${iso}`)
}

const threshold = { brightness: 80, size: 1000 }

const needsImprovements = computed((): boolean => {
  return (
    !!success.value &&
    (score.value.size > threshold.size ||
      score.value.brightness <= threshold.brightness ||
      score.value.geo !== 'FR')
  )
})

onMounted(async () => {
  await getCaptcha()

  const res = await storeDiagnose.fetchWebsites()

  websites.value = res
})

const getCaptcha = async () => {
  try {
    const res: string = await storeUser.fetchCaptcha()
    const captcha = document.getElementById('captchaImg')
    if (captcha) {
      captcha.innerHTML = res
    }
  } catch (error) {
    const { form } = handleError(error)
    serverError.value = form
  }
}

const checkForm = async () => {
  msg.value = {}
  isLoading.value = true
  serverError.value = ''
  score.value = {
    size: 0,
    brightness: 0,
    geo: ''
  }

  try {
    validateForm(fields.value)

    const res = await storeDiagnose.send(
      fields.value.url.value as string,
      fields.value.captcha.value as string
    )
    score.value = res.score
    fields.value.url.value = res.hostname
    success.value = true
  } catch (error) {
    const { field, form } = handleError(error)
    msg.value = field
    serverError.value = form
  } finally {
    isLoading.value = false
    await getCaptcha()
  }
}

const updateModel = (fieldName: string, newValue: string) => {
  fields.value[fieldName].value = newValue
  delete msg.value[fieldName]
}

const blue = 63

const darknessBackground = (val: number, max: number) => ({
  'background-color': `rgb(${((max - val) * 255) / max}, ${(val * 255) / max}, ${blue})`
})

const geoBackground = (val: string) => ({
  'background-color':
    val === 'FR'
      ? `rgb(0, 255, ${blue})`
      : getEuropeIsoCodes.includes(val)
        ? `rgb(127, 127, ${blue})`
        : `rgb(255, 0, ${blue})`
})

const weightBackground = (val: number) => ({
  'background-color':
    val < 1000
      ? `rgb(0, 255, ${blue})`
      : val < 2000
        ? `rgb(127, 127, ${blue})`
        : `rgb(255, 0, ${blue})`
})
</script>

<style lang="scss" scoped>
.diagnose {
  &__title {
    @include font-header;
  }

  &__results {
    display: flex;
    flex-direction: column;
    justify-content: unset;
  }

  &__rows {
    display: flex;
    flex-direction: column;
    gap: $spacing-32;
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

  &__contact {
    justify-content: center;
  }

  &__ranking {
    flex-direction: column;

    &__title {
      @include font-subheader;
      margin-bottom: 20px;
    }

    &__table {
      border-collapse: collapse;

      thead {
        font-weight: bold;

        th {
          padding: 10px;
          border: 1px solid $scheme-invert-bis;
        }
      }

      td {
        padding: 5px;
        border: 1px solid $scheme-invert-bis;
      }
    }
  }
}
</style>
