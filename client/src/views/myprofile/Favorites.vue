<template>
  <div>
    <h1 class="display-5 fw-bold">My favorites</h1>
    <p class="fs-4">All your favorites collected in your lists!</p>

    <b-container fluid>
      <favorite-lists />
    </b-container>
  </div>
</template>

<script>
import FavoriteLists from '@/components/favorites/FavoriteLists.vue'
import { Api } from '@/Api.js'
import router from '@/router'

export default {
  name: 'favorites',
  data() {
    return {
      message: ''
    }
  },
  components: { FavoriteLists },
  methods: {
    // To check if the user is logged in
    async checkUser() {
      try {
        const res = await Api.get('/users/auth')
        this.message = res.data.message
      } catch (error) {
        this.message = error.response.data.error
      }

      if (this.message !== "User is logged in!") {
        router.push('/login')
      }
      this.message = ''
    }
  },
  beforeMount() {
    this.checkUser()
  }
}
</script>
