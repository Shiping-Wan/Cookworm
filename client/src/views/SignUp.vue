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

  <b-button variant="info" class="mx-1" @click="postUser">Enter</b-button>

  <div>
    <b-alert show>Default Alert</b-alert>
    <b-alert v-if=success variant="success" show>You have been successfully signed up</b-alert>
    <b-alert v-else variant="danger" show>
      <h4 class="alert-heading">Sign up denied</h4>
      <p>
        {{ message }}
      </p>
    </b-alert>
  </div>

</template>

<script>
import api from '../Api.js'

export default {
  name: 'signup',
  data() {
    return {
      email: '',
      password: '',
      username: '',
      message: '',
      success: false
    }
  },
  methods: {
    async postUser() {
      await api.post('/users', {
        email: this.email,
        password: this.password,
        username: this.username
      })
        .then(response => {
          this.message = response.data.message,
          this.success = true
        })
        .catch(error => {
          this.message = error.response.data.message,
          this.success = false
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
