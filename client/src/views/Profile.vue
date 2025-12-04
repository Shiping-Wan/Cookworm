<template>
  <div>
    <h1 class="display-5 fw-bold">My profile</h1>
    <p class="fs-4">Welcome to your profile page</p>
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
        const res = await Api.get('/users/auth', {})
        this.email = res.data.user

        // To get the user's data
        try {
          const resUser = await Api.get('users/' + this.email, {})
          this.username = resUser.data.username
        } catch (error) {
          this.message = error.response.data.error
        }
      } catch (error) {
        this.message = error.response.data.error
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
