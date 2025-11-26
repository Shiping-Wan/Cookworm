<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">Sign up</h1>
      <p class="fs-4">Please enter your credentials to sign up</p>
      <b-button class="btn_message" variant="primary" v-on:click="getMessage()" >search</b-button>
      <p class="col-xl-9">Message from the server:<br/>
      {{ message }}</p>
    </b-container>
  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'signup',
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
