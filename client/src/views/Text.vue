<template>
  <b-container id="text-page">
    <b-row>
      <b-col v-show="showInfo" lg="4" class="mx-auto my-2">
        <text-info></text-info>

        <save-to-favorites
          v-if="textId !== null"
          content-type="text"
          :content-id="textId"
          @saved="onSaved"
        />

        <vote-container
          :content-id="textId"
          content-type="texts"
          :allow-vote="loggedIn"
        />
      </b-col>
      <b-col lg="8" class="mx-auto my-2"><text-content></text-content></b-col>
    </b-row>
  </b-container>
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
      loggedIn: true,
      showInfo: true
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
    },

    async getText() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const textId = this.$route.params.textId
      await Api.get('/texts/' + textId)
        .catch(error => {
          // This get is only used to hide the auxualry information in case the text does not exist
          console.error(error.response)
          this.showInfo = false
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
    this.getText()
    this.checkUser()
  }
}
</script>

<style scoped>
/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #text-page{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }
}
</style>
