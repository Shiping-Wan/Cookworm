<template>
  <div>
    <text-info></text-info>
    <text-content></text-content>
  </div>
</template>

<script>
import TextInfo from '@/components/texts/TextInfo.vue'
import TextContent from '@/components/texts/TextContent.vue'

export default {
  components: { TextInfo, TextContent },
  name: 'text_page'
}
</script>
