<template>
  <div class="templatePreview" @mouseover="showButton" @mouseleave="hideButton">
    <iframe
      v-if="brand != null && brand.length >= 4"
      :id="slug"
      :src="'/preview/' + slug + '.html?title=' + brand"
      :height="size"
      :width="size"
    />
    <BdButton
      type="primary"
      :style="{ visibility: buttonVisible ? 'visible' : 'hidden', width: size + 'px' }"
      @click="$emit('click')"
    >
      {{ $t('template@choose_this_template') }}
    </BdButton>
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'

withDefaults(
  defineProps<{
    slug: string
    size: number
    brand: string
  }>(),
  {
    slug: '',
    size: 320,
    brand: ''
  }
)

const buttonVisible = ref(false)

const showButton = () => {
  buttonVisible.value = true
}
const hideButton = () => {
  buttonVisible.value = false
}
</script>

<style lang="scss" scoped>
.templatePreview {
  display: flex;
  flex-direction: column;
}
</style>
