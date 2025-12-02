<template>
  <h1 class="display-5 fw-bold">Log In</h1>
  <p class="fs-4">Please input your credentials to log in</p>

  <b-form>
    <!-- Email input -->
    <b-form-group
      id="emailInput"
      class="mx-5 my-3"
      label="Please input your email"
      label-for="input-email"
      valid-feedback="Thank you, you have been successfully logged in!"
      :invalid-feedback="invalidFeedback"
      :state="state"
    >
      <b-form-input id="input-email" v-model="email" placeholder="email" type="email" :state="state"></b-form-input>
    </b-form-group>

    <!-- Password input -->
    <b-form-group
      id="passwordInput"
      class="mx-5 my-3"
      label="Please input your password"
      label-for="input-password"
      valid-feedback="Thank you, you have been successfully logged in!"
      :invalid-feedback="invalidFeedback"
      :state="state"
    >
      <b-form-input id="input-password" v-model="password" placeholder="password" type="password" :state="state"></b-form-input>
    </b-form-group>

    <!-- To click when finished inputting credentials -->
    <b-button variant="info" class="mx-1 my-2" @click="postUser">Enter</b-button>
  </b-form>

  

  <div>
    <b-link to="/signup" target="_self">Don't have an account? Click here to sign up</b-link>
  </div>
</template>

<script>
import { Api } from '../Api.js'

export default {
  name: 'login',
  data() {
    return {
      email: '',
      password: '',
      message: '', // The error message
      verified: null // The check if the user has been successfully added
    }
  },
  methods: {
    // To create a new user with the input
    async postUser() {
      try {
        await Api.post('/users/login', {
          email: this.email,
          password: this.password
        })

        this.verified = true
      } catch(error) {
          this.message = error.response.data.error
          this.verified = false
      }
    }
  },
  // Checks if input is correct
  computed: {
    state() {
      return this.verified
    },
    invalidFeedback() {
      if (this.verified === false && this.message) {
        return this.message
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
