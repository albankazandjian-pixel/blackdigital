<template>
  <BdSection class="templateChoice">
    <BdForm :title="$t('template@title')" :model-value="false" class="templateChoice__content">
      <BdRadio
        name="websiteType"
        v-model="storeBuilder.websiteType"
        :options="radioOptions"
        :label="$t('template@what_type_of_website')"
      />
      <BdInput
        id="brand"
        v-if="storeBuilder.websiteType"
        v-model="storeBuilder.brand"
        ref="brand"
        :label="t('template@what_is_the_name')"
        :placeholder="t('template@please_enter_your_brand')"
        v-element-visibility="
          function (state: boolean) {
            $animate('fade', state, brand)
          }
        "
      />
      <div
        v-if="storeBuilder.websiteType && storeBuilder.brand && storeBuilder.brand.length >= 4"
        class="templateChoice__previews"
      >
        <TemplatePreview
          v-for="template in getTemplates"
          v-bind:key="template"
          :size="360"
          :slug="template"
          :brand="storeBuilder.brand"
          @click="goToStep3(template)"
        />
      </div>
    </BdForm>
    <!-- <div v-if="fields.websiteType && fields.brand && fields.brand.value.length >= 4">
      <div v-for="row in rows(getTemplates)" :key="row.id" class="tile is-ancestor mt-3">
        <div
          v-for="template in row"
          :key="template.slug"
          class="tile is-parent is-4"
          data-aos="fade"
        > -->

    <!-- </div>
      </div>
    </div> -->
  </BdSection>
</template>

<script lang="ts" setup>
import TemplatePreview from '@/components/TemplatePreview.vue'
// import order from '@/components/Order'
import { computed, onMounted, ref } from 'vue'
import { orderStore } from '@/stores/order'
import BdRadio from '@/components/atoms/BdRadio.vue'
import { useI18n } from 'vue-i18n'
import { vElementVisibility } from '@vueuse/components'
import { useRouter } from 'vue-router'
import { builderStore } from '@/stores/builder'

const router = useRouter()
const brand = ref(null)
const storeOrder = orderStore()
const storeBuilder = builderStore()
// const msg = ref<ErrorMessages>({})

const { t } = useI18n()

const websiteTypesTemplates = ref<Record<string, string[]>>({})
const websiteTypesIcons: Record<string, string> = {
  entreprise: 'building',
  shop: 'store',
  photo: 'camera',
  music: 'music',
  design: 'palette',
  restaurant: 'utensils',
  hotel: 'hotel',
  event: 'calendar',
  blog: 'blog',
  beauty: 'spa',
  resume: 'user',
  other: 'gem'
}

const radioOptions = ref<Record<string, { value: string; icon: string }>>({})

onMounted(async () => {
  websiteTypesTemplates.value = await storeOrder.getTemplates()

  Object.keys(websiteTypesTemplates.value).forEach(function (key) {
    radioOptions.value[key] = { value: t('company_types.' + key), icon: websiteTypesIcons[key] }
  })
})

const getTemplates = computed(() => {
  if (storeBuilder.websiteType) {
    return websiteTypesTemplates.value[storeBuilder.websiteType]
  }
  return []
})

const goToStep3 = (template: string) => {
  storeBuilder.template = template
  router.push({
    name: 'PlanChoice'
  })
}
// async mounted(): Promise<void> {
//   var data = order.get()
//   if (Object.keys(data).length === 0 && data.constructor === Object) {
//     this.$router.push({ name: 'DomainSearch' })
//   }
//   for (const prop in data) {
//     if (prop in this) {
//       this[prop] = data[prop]
//     }
//   }
//   focus()
//   var listener = () => {
//     if (
//       document.activeElement &&
//       document.activeElement.tagName == 'IFRAME' &&
//       document.activeElement.classList.contains('preview')
//     ) {
//       this.goToStep3(document.activeElement.id)
//     }
//     window.removeEventListener('blur', listener)
//   }

//   window.addEventListener('blur', listener)

//   await this.getTemplatesByCategories()
// }

// scrollTo(id: string): void {
//   setTimeout(() => {
//     document.getElementById(id)?.scrollIntoView({
//       behavior: 'smooth',
//       block: 'start',
//       inline: 'nearest'
//     })
//     setTimeout(() => {
//       (this.$refs.brand as Vue & { focus: () => void }).focus()
//     }, 300)
//   }, 250)
// }

// const rows = (obj: string[]): string[][] => {
//   if (!obj) {
//     return [[]]
//   }
//   const numberOfColumns = 3
//   let rows: string[][] = []
//   let count = 0
//   var row: string[] = []
//   for (let i = 0; i < obj.length; i++) {
//     count++
//     row.push(obj[i])
//     if (count % numberOfColumns == 0 || i == obj.length - 1) {
//       rows.push(row)
//       row = []
//     }
//   }
//   return rows
// }
</script>

<style lang="scss" scoped>
.templateChoice {
  :deep(.radio__container) {
    @include box-shadow();
    background-color: $scheme-main;
    padding: $spacing-16 $spacing-8;
  }
  :deep(.radio__content) {
    width: 180px;
  }

  &__previews {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-32;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: $spacing-32;
  }
}
</style>
