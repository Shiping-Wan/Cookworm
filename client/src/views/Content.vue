<template>
    <div>
        <h1 class="display-5 fw-bold">Content test</h1>
        <p class="fs-4">Here is all the current texts:<br/>
            {{ texts }}
        </p>
  </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api'

export default {
  name: 'contents',
  data() {
    Api.get('/texts')
      .then(response => {
        this.texts = response.data.texts
      })
      .catch(error => {
        this.texts = error.response
      })
    return {
      texts: this.texts
    }
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
