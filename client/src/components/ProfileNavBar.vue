<template>
  <b-navbar id="sidebar" class="flex-column align-items-start">
    <b-navbar-nav class="flex-column w-100">
      <b-button class="mx-3 mt-4 mb-2" to="/profile" target="_self">My profile</b-button>
      <b-button class="mx-3 my-2" to="/content" target="_self">My content</b-button>
      <b-button class="mx-3 my-2" to="/favorites" target="_self">Favorites</b-button>
      <b-button class="mx-3 my-2" variant="danger" @click="logOut">Log out</b-button>
    </b-navbar-nav>
  </b-navbar>
</template>

<script>
import { Api } from '@/Api.js'
import router from '@/router'

export default {
  name: 'profileNavBar',
  data() {
    return {
      message: ''
    }
  },
  methods: {
    async logOut() {
      try {
        const res = await Api.post('/users/logout')
        this.message = res.data.message
      } catch (error) {
        this.message = error.response.data.error
      }

      if (this.message === "Logged out successfully!") {
        // Returns the now logged out user to the homepage
        router.push('/')
      }
      alert(this.message)
      this.message = ''
    }
  }
}
</script>

<style>
#sidebar{
  width: 20%;
  background-color: cadetblue;
}
</style>
