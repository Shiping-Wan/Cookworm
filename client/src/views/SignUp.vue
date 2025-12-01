<template>
  <h1 class="display-5 fw-bold">Sign up</h1>
  <p class="fs-4">Please enter your credentials to sign up</p>

  <div>
    <!-- Email input -->
    <b-form-group
      id="emailInput"
      class="mx-5 my-2"
      description="Please input a valid email"
      label="Enter your email"
      label-for="input-email"
      valid-feedback="Thank you!"
      :invalid-feedback="invalidFeedback"
      :state="state"
    >
      <b-form-input id="input-email" size="5" v-model="email" placeholder="email" :state="state"></b-form-input>
    </b-form-group>
    <!-- Password input -->
    <b-form-group
      id="passwordInput"
      class="mx-5 my-2"
      description="Please input a password that at least 8 characters long"
      label="Enter your password"
      label-for="input-password"
      valid-feedback="Thank you!"
      :invalid-feedback="invalidFeedback"
      :state="state"
    >
      <b-form-input id="input-password" v-model="password" placeholder="password" type="password" :state="state"></b-form-input>
    </b-form-group>
    <!-- Username input -->
    <b-form-group
      id="usernameInput"
      class="mx-5 my-2"
      description="Please input your desired username"
      label="Enter your username"
      label-for="input-username"
      valid-feedback="Thank you!"
      :invalid-feedback="invalidFeedback"
      :state="state"
    >
      <b-form-input id="input-username" v-model="username" placeholder="username" :state="state"></b-form-input>
    </b-form-group>
  </div>
  <!-- To click when finished inputting credentials -->
  <b-button variant="info" class="mx-1" @click="postUser">Enter</b-button>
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
      message: '', // The error message
      verified: false // The check if the user has been successfully added
    }
  },
  methods: {
    // To create a new user with the input
    async postUser() {
      try {
        await Api.post('/users', {
          email: this.email,
          password: this.password,
          username: this.username
        })

        this.verified = true
      } catch(error) {
          this.message = error.response?.data?.error
          this.verified = false
      }
    }
  },
  // Checks for if correct input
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
