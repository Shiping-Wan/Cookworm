<template>
  <div>
    <text-info></text-info>
    <save-to-favorites
      v-if="textId !== null"
      content-type="text"
      :content-id="textId"
      @saved="onSaved"
    />
    <text-content></text-content>

    <vote-container
      :content-id="Number($route.params.textId)"
      content-type="Text"
    />

  </div>
</template>

<script>
import TextInfo from '@/components/texts/TextInfo.vue'
import TextContent from '@/components/texts/TextContent.vue'
import SaveToFavorites from '@/components/favorites/SaveToFavorites.vue'
import VoteContainer from '@/components/VoteContainer.vue'

export default {
  name: 'text_page',
  components: { VoteContainer, TextInfo, TextContent, SaveToFavorites },

  methods: {
    onSaved() {
      alert('Saved to favorites!')
    }
  },

  computed: {
    // Extracts textId from the route and converts it to a number
    textId() {
      const ID = Number(this.$route.params.textId)
      if (Number.isInteger(ID)) {
        return ID
      }
      return null
    }
  }
}
</script>
