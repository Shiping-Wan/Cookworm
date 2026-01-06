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
      :content-id="textId"
      content-type="texts"
      :allow-vote="loggedIn"
    />

  </div>
</template>

<script>
import TextInfo from '@/components/texts/TextInfo.vue'
import TextContent from '@/components/texts/TextContent.vue'
import SaveToFavorites from '@/components/favorites/SaveToFavorites.vue'
import VoteContainer from '@/components/VoteContainer.vue'
import { Api } from '@/Api.js'

export default {
  name: 'text_page',
  components: { VoteContainer, TextInfo, TextContent, SaveToFavorites },

  data() {
    return {
      loggedIn: true
    }
  },

  methods: {
    onSaved() {
      alert('Saved to favorites!')
    },

    async checkUser() {
      await Api.get('/auth')
        .then(async response => {
          this.loggedIn = response.data.loggedIn
        })
        .catch(error => {
          console.error(error.response)
        })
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
  },

  beforeMount() {
    this.checkUser()
  }
}
</script>
