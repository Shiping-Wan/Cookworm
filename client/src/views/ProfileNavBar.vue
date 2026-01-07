<template>
  <b-container>
    <b-row>
      <b-col cols="lg-2">
        <BCard id="profile-sidebar" no-body>
          <BTabs
            pills
            card
            vertical
            variant="secondary"
          >
            <BTab @click="switchToWorks" title="My works" active></BTab>
            <BTab @click="switchToFavorites" title="Favorites" active></BTab>
            <BTab @click="switchToProfile" title="Profile" active></BTab>
            <BTab title="Log out" variant="danger" @click="logOut"></BTab>
          </BTabs>
        </BCard>
        </b-col>

        <b-col cols="lg-9">
          <MyWorks v-show="worksSelected"></MyWorks>
          <Favorites v-show="favoritesSelected"></Favorites>
          <Profile v-show="profileSelected"></Profile>
        </b-col>
    </b-row>
  </b-container>
</template>

<script>
import { Api } from '@/Api.js'
import MyWorks from '@/components/myprofile/MyWorks.vue'
import Favorites from '@/components/myprofile/Favorites.vue'
import Profile from '@/components/myprofile/Profile.vue'

export default {
  name: 'profileNavBar',
  data() {
    return {
      message: '',
      isLoggedIn: false,
      worksSelected: false,
      favoritesSelected: false,
      profileSelected: true
    }
  },
  components: {
    MyWorks,
    Favorites,
    Profile
  },
  methods: {
    // To check if the user is logged in
    async checkUser() {
      try {
        const res = await Api.get('/auth')
        this.isLoggedIn = res.data.loggedIn
      } catch (err) {
        console.error(err.response.data.error)
      }

      if (this.isLoggedIn === false) {
        this.$router.push('/login')
      }
    },
    async logOut() {
      try {
        const res = await Api.post('/users/logout')
        this.message = res.data.message
      } catch (err) {
        this.message = err.response.data.error
      }

      if (this.message === 'Logged out successfully!') {
        // Returns the now logged-out user to the homepage
        this.$router.push('/')
      }
      alert(this.message)
      this.message = ''
    },

    switchToWorks() {
      this.worksSelected = true
      this.favoritesSelected = false
      this.profileSelected = false
    },

    switchToFavorites() {
      this.worksSelected = false
      this.favoritesSelected = true
      this.profileSelected = false
    },

    switchToProfile() {
      this.worksSelected = false
      this.favoritesSelected = false
      this.profileSelected = true
    }
  },
  beforeMount() {
    this.checkUser()
  }
}
</script>

<style>
#profile-sidebar{
  width: 20%;
  background-color: green;
}
</style>
