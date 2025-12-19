<template>
  <div>
    <h1 class="display-5 fw-bold">Log In</h1>
    <p class="fs-4">Please input your credentials to log in</p>

    <b-form @submit.prevent="postUser">
    <b-form @submit.prevent="postUser">
      <!-- Email input -->
      <b-form-group
        id="emailInput"
        class="mx-5 my-3"
        label="Please input your email"
        label-for="input-email"
        valid-feedback="Correct!"
        :invalid-feedback="invalidFeedbackEmail"
        :state="stateEmail"
      >
        <b-form-input id="input-email" v-model="email" placeholder="email" type="email" :state="stateEmail"></b-form-input>
      </b-form-group>

      <!-- Password input -->
      <b-form-group
        id="passwordInput"
        class="mx-5 my-3"
        label="Please input your password"
        label-for="input-password"
        valid-feedback="Thank you, you have been successfully logged in!"
        :invalid-feedback="invalidFeedbackPassword"
        :state="statePassword"
      >
        <b-form-input id="input-password" v-model="password" placeholder="password" type="password" :state="statePassword"></b-form-input>
      </b-form-group>

      <!-- To click when finished inputting credentials -->
      <b-button type="submit" variant="info" class="mx-1 my-2">
        Enter
      </b-button>
    </b-form>

    <div>
      <b-link to="/signup" target="_self">Don't have an account? Click here to sign up</b-link>
    </div>
  </div>
</template>

<script>
import { Api } from '@/Api.js'

export default {
  name: 'login',
  data() {
    return {
      email: '',
      password: '',
      message: '', // The error message

      // The check if the user has been successfully added
      verifiedEmail: null,
      verifiedPassword: null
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

        this.message = ''
        this.verifiedEmail = true
        this.verifiedPassword = true
      } catch (error) {
        this.message = error.response.data.error
      }
    }
  },
  // Checks if input is correct
  computed: {
    stateEmail() {
      if (this.message === 'Missing email!' || this.message === 'User does not exist!') {
        this.verifiedEmail = false
      } else if (this.verifiedEmail !== true) {
        this.verifiedEmail = null
      }

      return this.verifiedEmail
    },
    statePassword() {
      if (this.message === 'Missing password!' || this.message === 'Invalid credentials!') {
        this.verifiedPassword = false
      } else if (this.verifiedPassword !== true) {
        this.verifiedPassword = null
      }

      return this.verifiedPassword
    },

    invalidFeedbackEmail() {
      if (this.verifiedEmail === false && this.message) {
        return this.message
      }

      return null
    },
    invalidFeedbackPassword() {
      if (this.verifiedPassword === false && this.message) {
        return this.message
      }

      return null
    }
  }
}
</script>
