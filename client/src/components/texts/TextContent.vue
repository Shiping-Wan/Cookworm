<template>
  <div>
    <!--Titles-->
    <hr class="border-3">
    <!-- This title only shows up if there is an error, displaying the status code and message -->
    <h1 v-if="error.length" class="display-5 fw-bold">Error {{ status }} : {{ error }}</h1>
    <h1 class="display-5 fw-bold">{{ title }}</h1>
    <hr class="border-3">

    <!--Content-->
    <b-container class="text-start" style="white-space: pre-line"> <!--The styling here makes sure that a new line is properly displayed on the content page.-->
      {{ body }}
    </b-container>
  </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api.js'

export default {
  name: 'text_content',
  data() {
    return {
      title: '',
      body: '',
      error: '',
      status: ''
    }
  },
  methods: {
    async getText() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const textId = this.$route.params.textId
      await Api.get('/texts/' + textId)
        .then(async response => {
          this.title = response.data.text.textTitle
          this.body = response.data.text.textBody
        })
        .catch(error => {
          console.error(error.response)
          this.error = error.response.data.error
          this.status = error.response.status
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getText()
  }
}
</script>

<style scoped>
hr{
  border-color: var(--accent);
  border-width: 3px;
}
</style>
