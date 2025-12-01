<template>
  <h1 class="display-5 fw-bold">Sign up</h1>
  <p class="fs-4">Please enter your credentials to sign up</p>

  <div>
    <b-form-input v-model="email" placeholder="email"></b-form-input>
    <div class="mb-4">Enter your email address</div>
    <b-form-input v-model="password" placeholder="password" type="password"></b-form-input>
    <div class="mb-4">Enter your password. It must be min. 8 and max. 20 char. long</div>
    <b-form-input v-model="username" placeholder="username"></b-form-input>
    <div class="mb-4">Enter your desired username</div>
  </div>

  <b-button variant="info" class="mx-1" @click="postUser">Enter</b-button>

  <div>
    <b-alert v-if="verified" variant="success" show>You have been successfully signed up</b-alert>
    <b-alert v-else-if="verified === false && message" variant="danger" show>
      <h4 class="alert-heading">Sign up denied</h4>
      <p show>
        {{ message }}
      </p>
    </b-alert>
  </div>

</template>

<script>
import { Api } from '../Api.js'

export default {
  name: 'signup',
  data() {
    return {
      email: '',
      password: '',
      username: '',
      message: '',
      verified: false
    }
  },
  methods: {
    async postUser() {
      try {
        const response = await Api.post('/users', {
          email: this.email,
          password: this.password,
          username: this.username
        })

        this.message = response.data.message
        this.verified = true
      } catch(error) {
          this.message = error.response?.data?.error
          this.verified = false
      }
    }
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
