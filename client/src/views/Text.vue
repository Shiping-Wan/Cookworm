<template>
    <div>
        <h1 class="display-5 fw-bold">Text content test</h1>
        <p class="fs-4">Here is the text with ID {{ this.$route.params.textId }}:<br/>
            {{ text_content }}
        </p>
  </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api'

export default {
  name: 'text_content',
  data() {
    return {
      text_content: ''
    }
  },
  methods: {
    async getText() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const textId = this.$route.params.textId
      await Api.get('/texts/' + textId)
        .then(response => {
          this.text_content = response.data.text
        })
        .catch(error => {
          this.text_content = error.response
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getText()
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
