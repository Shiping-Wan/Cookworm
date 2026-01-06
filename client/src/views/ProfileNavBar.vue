<template>
  <BCard no-body>
    <BTabs
      pills
      card
      vertical
      variant="secondary"
    >
      <BTab title="Content" active>
        <Content></Content>
      </BTab>
      <BTab title="Favorites" active>
        <Favorites></Favorites>
      </BTab>
      <BTab title="Profile" active>
        <Profile></Profile>
      </BTab>
      <BTab title="Log out" variant="danger" @click="logOut"></BTab>
    </BTabs>
  </BCard>
</template>

<script>
import { Api } from '@/Api.js'
import router from '@/router'
import { BCard } from 'bootstrap-vue-next'
import Content from '@/components/myprofile/Content.vue'
import Favorites from '@/components/myprofile/Favorites.vue'
import Profile from '@/components/myprofile/Profile.vue'

export default {
  name: 'profileNavBar',
  data() {
    return {
      message: '',
      auth_message: ''
    }
  },
  components: {
    Content,
    Favorites,
    Profile
  },
  methods: {
    // To check if the user is logged in
    async checkUser() {
      try {
        const res = await Api.get('/users/auth')
        this.auth_message = res.data.message
      } catch (error) {
        this.auth_message = error.response.data.error
      }

      if (this.auth_message !== "User is logged in!") {
        router.push('/login')
      }
      this.auth_message = ''
    },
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
  },
  beforeMount() {
    this.checkUser()
  }
}
</script>

<style>
#sidebar{
  width: 20%;
  background-color: cadetblue;
}
</style>
