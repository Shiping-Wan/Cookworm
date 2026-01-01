<template>
  <!-- Page screen if user is logged in -->
  <div v-if="email.length">
    <template>
      <!-- #region template -->
      <b-navbar
        v-b-color-mode="'dark'"
        toggleable="lg"
        variant="primary"
        class="navbar-nav-scroll"
      >
        <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
        <b-collapse id="nav-collapse" is-nav>
          <b-navbar-nav class="ms-auto mb-2 mb-lg-0">
            <b-nav-item to="/profile">profile</b-nav-item>
            <b-nav-item to="/settings">Settings</b-nav-item>
            <b-nav-item to="/favorites">Favorites</b-nav-item>
          </b-navbar-nav>
        </b-collapse>
      </b-navbar>
    </template>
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
import { Api } from '@/Api.js'

export default {
  name: 'profile',
  data() {
    return {
      email: '',
      username: '',
      password: '',
      message: '' // The error message when user is not logged in
    }
  },
  methods: {
    // To check if the user is logged in
    async checkUser() {
      try {
        const res = await Api.get('/users/auth')
        this.email = res.data.email
        this.username = res.data.username
        this.password = res.data.password
      } catch (error) {
        this.message = error.response.data.error
      }
    }
  },
  beforeMount() {
    this.email = ''
    this.message = ''
    this.checkUser()
  }
}
</script>
