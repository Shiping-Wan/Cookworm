<template>
  <h1 class="display-5 fw-bold">Sign up</h1>
  <p class="fs-4">Please enter your credentials to sign up</p>

  <div>
    <b-form-group
      id="emailInput"
      description="Please input a valid email"
      label="Enter your email"
      label-for="input-email"
      valid-feedback="Thank you!"
      :invalid-feedback="invalidFeedback"
      :state="state"
    >
      <b-form-input id="input-email" v-model="email" placeholder="email" :state="state"></b-form-input>
    </b-form-group>

    <b-form-group
      id="passwordInput"
      description="Please input a password that is between 8 - 20 characters long"
      label="Enter your password"
      label-for="input-password"
      valid-feedback="Thank you!"
      :invalid-feedback="invalidFeedback"
      :state="state"
    >
      <b-form-input id="input-password" v-model="password" placeholder="password" type="password" :state="state"></b-form-input>
    </b-form-group>

    <b-form-group
      id="usernameInput"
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
  },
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
