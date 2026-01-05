<template>
  <div id="sidebar" class="vh-100">
    <b-nav vertical pills>
      <b-nav-item to="/profile">My profile</b-nav-item>
      <b-nav-item to="/settings">Settings</b-nav-item>
      <b-nav-item to="/favorites">Favorites</b-nav-item>
      <b-nav-item variant="danger" @click="logOut">Log out</b-nav-item>
    </b-nav>
  </div>
</template>

<script>
import { Api } from '@/Api.js'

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
        router.push('/')
      }

      alert(this.message)
      this.message = ''
    }
  },
}
</script>

<style>

#sidebar{
  width: 20%;
  background-color: mediumturquoise;
}

</style>
