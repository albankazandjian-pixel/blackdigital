<template>
  <BdSection class="domainSearch">
    <div v-if="!showDomain" class="domainSearch__search">
      <BdForm
        :title="t('domain@title')"
        :sub-title="`&#x1F4A1;${t('domain@subtitle')}`"
        :modelValue="false"
        @submit="search"
      >
        <BdSelect
          id="country"
          v-model="store.country"
          name="country"
          :label="$t('form@country')"
          @update:modelValue="updateModel('country', $event)"
          :options="sortedCountries"
          :error="msg.country"
          :placeholder="$t('form@choose_your_country')"
        />
        <BdInput
          id="domain"
          v-model="fields.domain.value"
          name="domain"
          :error="msg.domain"
          :placeholder="$t('domain@please_enter_the_domain')"
          @update:modelValue="updateModel('domain', $event)"
        />
        <BdButton type="primary" :disabled="isLoading" :loading="isLoading">
          <font-awesome-icon icon="search" />
        </BdButton>
      </BdForm>

      <BdBox v-for="suggestion in suggestions" :key="suggestion.domain" class="domainSearch__box">
        <h4 class="domainSearch__box__title">
          {{ suggestion.domain }}
        </h4>
        <div class="domainSearch__box__price">
          <template v-if="suggestion.price == 0">
            {{ $t('global@free') }}
          </template>
          <template v-else>
            <s v-if="suggestion.discount"> &euro; {{ suggestion.old_price?.toFixed(2) }} </s>
            &euro; {{ suggestion.price.toFixed(2) }}
            {{
              suggestion.max_duration == 1
                ? $t('domain@for_the_first_year')
                : '/ ' + $t('global@year')
            }}
          </template>
        </div>
        <BdButton @click="goToStep2(suggestion.domain)">
          {{ $t('global@select') }}
        </BdButton>
      </BdBox>
    </div>

    <BdBox class="domainSearch__association">
      <BdForm
        :title="t('domain@domain_association_subtitle')"
        :sub-title="t('domain@domain_association_description')"
        :modelValue="false"
        @submit="submitAssociation"
      >
        <BdButton v-if="!showDomain">
          {{ t('domain@domain_association_cta') }}
        </BdButton>

        <div v-if="showDomain">
          <BdInput
            id="domain"
            v-model="fields.domain.value"
            name="domain"
            :error="msg.domain"
            :placeholder="$t('domain@please_enter_the_domain')"
            @update:modelValue="updateModel('domain', $event)"
          />
          <BdButton type="primary" :disabled="isLoading">
            {{ $t('global@continue') }}
          </BdButton>
        </div>
      </BdForm>
    </BdBox>
  </BdSection>
</template>

<script lang="ts" setup>
import BdBox from '@/components/atoms/BdBox.vue'
import BdForm from '@/components/atoms/BdForm.vue'
import FormError from '@/helpers/FormError'
import {
  handleError,
  validateForm,
  type ErrorMessages,
  type Fields
} from '@/helpers/useFormValidation'
import { builderStore } from '@/stores/builder'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const { t, locale, messages } = useI18n()
const msg = ref<ErrorMessages>({})
const fields = ref<Fields>({
  domain: { value: (route.query.domain as string) ?? '' }
})
const store = builderStore()
let suggestions = ref<DomainInfo[]>([])
let isLoading = ref(false)
let showDomain = ref(false)
const serverError = ref('')

const sortedCountries = computed((): Record<string, string> => {
  return Object.entries(messages.value[locale.value].iso3136 as Record<string, string>)
    .sort(([, a], [, b]) => {
      if (a < b) {
        return -1
      }
      if (a > b) {
        return 1
      }
      return 0
    })
    .reduce((r, [k, v]) => ({ ...r, [k]: v }), {})
})

const updateModel = (fieldName: string, newValue: string) => {
  if (fieldName === 'country') {
    store.country = newValue
  } else if (fieldName === 'domain') {
    fields.value[fieldName].value = newValue
  }
  delete msg.value[fieldName]
}

const search = async () => {
  try {
    isLoading.value = true
    validateForm({ domain: fields.value.domain, country: { value: store.country } })
    const res = await store.search(fields.value.domain.value as string, store.country)
    suggestions.value = res.matches
  } catch (error) {
    const { field, form } = handleError(error)
    msg.value = field
    serverError.value = form
  } finally {
    isLoading.value = false
  }
}

const goToStep2 = (domain: string) => {
  store.domain = domain
  store.newDomain = true
  router.push({
    name: 'TemplateChoice'
  })
}

const submitAssociation = () => {
  if (!showDomain.value) showDomain.value = true
  else {
    try {
      isLoading.value = true
      validateForm({ domain: fields.value.domain, country: { value: store.country } })
      const reg = new RegExp(/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/, 'i')
      if (!reg.test(fields.value.domain.value as string)) {
        throw new FormError('Form error', { domain: t('form@error-invalid_domain') })
      }
      store.domain = fields.value.domain.value as string
      store.newDomain = false
      router.push({
        name: 'TemplateChoice'
      })
    } catch (error) {
      const { field, form } = handleError(error)
      msg.value = field
      serverError.value = form
    } finally {
      isLoading.value = false
    }
  }
}
</script>

<style lang="scss" scoped>
.domainSearch {
  &__title {
    @include font-header();
  }

  &__search {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;
  }

  &__box {
    display: flex;
    justify-content: space-between;
    align-items: center;

    &__title {
      @include font-subheader();
    }

    &__price {
      flex-grow: 2;
      display: flex;
      justify-content: flex-end;
    }
  }

  &__association {
    display: flex;
    flex-direction: column;
    gap: 0;
  }
}
</style>
