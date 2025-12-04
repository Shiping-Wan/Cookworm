<template>
  <div v-if="email.length">
    <h1 class="display-5 fw-bold">My profile</h1>
    <p class="fs-4">Welcome to your profile page</p>
  </div>

  <div v-else-if="message.length">
    <h1 class="display-5 fw-bold">401 Unauthorized</h1>
    <p class="fs-4">Please log in before you can access your profile page</p>

    <div>
      <b-link to="/login" target="_self" class="fs-2">Click here to log in</b-link>
    </div>
    <div>
      <b-link to="/signup" target="_self">Don't have an account? Click here to sign up</b-link>
    </div>
  </div>

  <div v-else>
    <h1 class="display-5 fw-bold">My profile</h1>
    <p class="fs-4">Loading</p>
  </div>
</template>

<script>
import { Api } from '../Api.js'

export default {
  name: 'profile',
  data() {
    return {
      email: '',
      username: '',
      message: '' // The error message when user is not logged in
    }
  },
  methods: {
    // To check if the user is logged in
    async checkUser() {
      try {
        const res = await Api.get('/users/auth', {
          withCredentials: true
        })
        this.email = res.data.user
        console.log(this.email)

        const resUser = await Api.get('users/' + this.email)
        this.username = resUser.data.username
        console.log(this.username)
      } catch (error) {
        this.message = error.response.data.error
        console.log(this.message)
      }
    }
  },
  beforeMount() {
    this.checkUser()
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
