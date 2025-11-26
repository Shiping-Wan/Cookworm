<template>
  <b-container fluid>
    <h1 class="display-5 fw-bold">Cookworm</h1>
    <p class="fs-4">Welcome to Cookworm, your recipes and reading website</p>
    <b-button class="btn_message" variant="primary" v-on:click="getMessage()" >search</b-button>
    <p class="col-xl-9">Message from the server:<br/>
    {{ message }}</p>
  </b-container>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'home',
  data() {
    return {
      message: 'none'
    }
  },
  methods: {
    getMessage() {
      Api.get('/')
        .then(response => {
          this.message = response.data.message
        })
        .catch(error => {
          this.message = error
        })
    }
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
