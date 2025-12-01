<template>
  <h1 class="display-5 fw-bold">Sign up</h1>
  <p class="fs-4">Please enter your credentials to sign up</p>

  <div>
    <b-form-input v-model="email" placeholder="email">email: {{ email }}</b-form-input>
    <div class="mb-4">Enter your email address</div>
    <b-form-input v-model="password" placeholder="password">password: {{ password }}</b-form-input>
    <div class="mb-4">Enter your password. It must be min. 8 and max. 20 char. long</div>
    <b-form-input v-model="username" placeholder="username">username: {{ username }}</b-form-input>
    <div class="mb-4">Enter your desired username</div>
  </div>

  <b-button variant="info" class="mx-1">Enter</b-button>

  <div>
    <b-alert show>Default Alert</b-alert>
    <b-alert variant="success" show>Success Alert</b-alert>
    <b-alert variant="warning" show>Warning Alert</b-alert>
  </div>

</template>

<script>
import api from '../Api.js';

export default {
  name: 'signup',
  data() {
    return {
      email: '',
      password: '',
      username: '',
      message: ''
    }
  },
  methods: {
    async postUser() {
    await api.post('/users')
      .then(response => {
        this.email = response.data.email,
        this.password = response.data.password,
        this.username = response.data.username
      })
      .catch(error => {
        this.user = error.response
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
