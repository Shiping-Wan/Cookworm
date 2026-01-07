<template>
  <b-container id="profile-page">
    <b-row>
      <b-col cols="lg-3">
        <BCard no-body id="outer-card">
          <BTabs
            id="profile-sidebar"
            :pills="!isMobileSized"
            fill
            :vertical="!isMobileSized"
          >
            <BTab @click="switchToWorks" title="My Works" active></BTab>
            <BTab @click="switchToFavorites" title="Favorites" active></BTab>
            <BTab @click="switchToProfile" title="Profile" active></BTab>
            <BTab title="Log Out" variant="danger" @click="logOut"></BTab>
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
      profileSelected: true,
      isMobileSized: false,
      windowWidth: window.innerWidth
    }
  },

  components: {
    MyWorks,
    Favorites,
    Profile
  },

  mounted() {
    // This is an event listener that checks for the size of the webpage screen every tick.
    // A tick is a measurement of time computers use for calculations, so it is a very small amount of time.
    this.$nextTick(() => {
      window.addEventListener('resize', this.onResize)
    })
  },

  beforeDestroy() {
    window.removeEventListener('resize', this.onResize)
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
    },

    onResize() {
      this.windowWidth = window.innerWidth
      if (this.windowWidth <= 992) {
        this.isMobileSized = true
      } else {
        this.isMobileSized = false
      }
    }
  },
  beforeMount() {
    this.checkUser()
    this.onResize()
  }
}
</script>

<style scoped>
/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #profile-page{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }
}

#profile-sidebar :deep(.nav-link) {
  margin: 0.2rem 0rem 0.2rem 0rem;
  color: var(--text);
  background-color: var(--primary);
  border-color: var(--primary) !important;
  transition: 0.5s;
}

#profile-sidebar :deep(.nav-link:hover) {
  color: var(--text-reversed);
  background-color: var(--accent);
  border-color: var(--accent);
  transform: scale(1.1);
}

#profile-sidebar :deep(.nav-link.active) {
  color: var(--text-reversed);
  background-color: var(--accent);
}

#profile-sidebar {
  background-color: var(--background);
}

#outer-card {
  margin: 2rem;
  border: none;
}
</style>
