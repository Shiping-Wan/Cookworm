<template>
  <div>
    <h1 class="display-5 fw-bold">Sign up</h1>
    <p class="fs-4">Please enter your credentials to sign up</p>

    <b-form>
      <!-- Email input -->
      <b-form-group
        id="emailInput"
        class="mx-5 my-3"
        label="Please input a valid email"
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
        label="Please input a password that at least 8 characters long"
        label-for="input-password"
        valid-feedback="Correct"
        :invalid-feedback="invalidFeedbackPassword"
        :state="statePassword"
      >
        <b-form-input id="input-password" v-model="password" placeholder="password" type="password" :state="statePassword"></b-form-input>
      </b-form-group>

      <!-- Username input -->
      <b-form-group
        id="usernameInput"
        class="mx-5 my-3"
        label="Please input your desired username"
        label-for="input-username"
        valid-feedback="Thank you, you have been successfully signed up!"
        :invalid-feedback="invalidFeedbackUsername"
        :state="stateUsername"
      >
        <b-form-input id="input-username" v-model="username" placeholder="username" :state="stateUsername"></b-form-input>
      </b-form-group>

      <!-- To click when finished inputting credentials -->
      <b-button variant="info" class="mx-1 my-2" @click="postUser">Enter</b-button>
    </b-form>

    <div>
      <b-link to="/login" target="_self">Already signed up? Click here to log in</b-link>
    </div>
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
      message: '', // The error message

      // The check if the user has been successfully added
      verifiedEmail: null,
      verifiedPassword: null,
      verifiedUsername: null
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
        this.message = ''

        this.verifiedEmail = true
        this.verifiedPassword = true
        this.verifiedUsername = true
      } catch (error) {
        this.message = error.response.data.error
      }
    }
  },
  // Checks if input is correct
  computed: {
    stateEmail() {
      if (this.message === 'Missing email!' || this.message === 'Invalid email!' || this.message === 'User already exists!') {
        this.verifiedEmail = false
      } else if (this.verifiedEmail !== true) {
        this.verifiedEmail = null
      }

      return this.verifiedEmail
    },
    statePassword() {
      if (this.message === 'Missing password!' || this.message === 'Password must be at least 8 characters long!') {
        this.verifiedPassword = false
      } else if (this.verifiedPassword !== true) {
        this.verifiedPassword = null
      }

      return this.verifiedPassword
    },
    stateUsername() {
      if (this.message === 'Missing username!' || this.message === 'Username cannot be longer than 20 characters!') {
        this.verifiedUsername = false
      } else if (this.verifiedUsername !== true) {
        this.verifiedUsername = null
      }

      return this.verifiedUsername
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
    },
    invalidFeedbackUsername() {
      if (this.verifiedUsername === false && this.message) {
        return this.message
      }
      return null
    }
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
