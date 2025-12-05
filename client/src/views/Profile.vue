<template>
  <!-- Page screen if user is logged in -->
  <div v-if="email.length">
    <b-button v-b-toggle.ProfileSidebar class="m my-1">Toggle Sidebar Icon</b-button>
    <b-sidebar id="ProfileSidebar" title="My profile" fluid="sm" bg-variant="secondary" shadow>
      <div class="px-2 py-1">
        <!-- For future: Add search bar for sidebar -->
        <nav class="mb-3">
          <b-nav vertical @click="hide">
            <b-nav-item to="/profile/settings">Profile settings</b-nav-item>
            <b-nav-item to="/profile/content">My creations</b-nav-item>
            <b-nav-item>
              <!-- To log out + alert -->
            </b-nav-item>
          </b-nav>
        </nav>
      </div>
    </b-sidebar>
  </div>

  <!-- Page screen if user is not logged in -->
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

  <!-- Page screen placeholder until it is determined if user is logged in -->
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
        const res = await Api.get('/users/auth')
        this.email = res.data.user

        const resUser = await Api.get('users/' + this.email)
        this.username = resUser.data.username
      } catch (error) {
        this.message = error.response.data.error
      }
    },
    async hide() {
      //
    }
  },
  beforeMount() {
    this.email = ''
    this.message = ''
    this.checkUser()
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
