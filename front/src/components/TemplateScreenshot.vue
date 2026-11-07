<template>
  <img
    v-if="info"
    :src="getImageUrl(size)"
    :alt="info.name"
    :srcset="
      getImageUrl(size * 3) + ' 3x,' + getImageUrl(size * 2) + ' 2x,' + getImageUrl(size) + ' 1x'
    "
  />
</template>
<script lang="ts" setup>
import { ref } from 'vue'

//   @Prop({ default: 'wordpress' })
//   type!: string

const info = ref<{ slug: string; name?: string; version?: string } | null>(null)

const props = withDefaults(
  defineProps<{
    size: number
    slug: string
  }>(),
  {
    size: 320
  }
)

const localTemplates = ['blackdigital-fashion']

if (!localTemplates.includes(props.slug)) {
  const response = await fetch(
    `https://api.wordpress.org/themes/info/1.2/?action=theme_information&request%5Bslug%5D=${props.slug}&request%5Blocale%5D=en_US&request%5Bwp_version%5D=5.3.2`,
    {
      method: 'GET'
    }
  )
  if (response.ok) {
    info.value = await response.json()
  }
} else {
  info.value = { slug: props.slug }
}

const getImageUrl = (size: number) => {
  if (!info.value) {
    return ''
  }
  if (localTemplates.includes(props.slug)) {
    return '/preview/' + props.slug + '.png'
  } else {
    return (
      'https://i0.wp.com/themes.svn.wordpress.org/' +
      info.value.slug +
      '/' +
      info.value.version +
      '/screenshot.png?w=' +
      size +
      '&strip=all'
    )
  }
}
</script>
