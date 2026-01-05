<template>
  <div id="sidebar" class="vh-100">
    <b-nav vertical>
      <b-button to="/profile">My profile</b-button>
      <b-button to="/settings">Settings</b-button>
      <b-button to="/favorites">Favorites</b-button>
      <b-button variant="danger" @click="logOut">Log out</b-button>
    </b-nav>
  </div>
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
        this.message = error.response.data.error || "Unknown error"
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
