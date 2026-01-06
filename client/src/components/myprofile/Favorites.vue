<template>
  <div>
    <h1 class="display-5 fw-bold">My favorites</h1>
    <p class="fs-4">All your favorites collected in your lists!</p>

    <b-container fluid>
      <favorite-lists />
    </b-container>

    <b-button class="my-3" variant="danger" @click="deleteFavorites">Delete all favorites</b-button>
  </div>
</template>

<script>
import FavoriteLists from '@/components/favorites/FavoriteLists.vue'
import { Api } from '@/Api.js'

export default {
  name: 'favorites',
  data() {
    return {
      is_admin: false,
      auth_message: '', // To check if the user is an admin
      delete_message: '' // To check if the deletion of all votes succeeds
    }
  },
  components: { FavoriteLists },
  methods: {
    // To check if the user is logged in
    async checkUser() {
      try {
        const res = await Api.get('/users/auth')
        this.is_admin = res.data.role
      } catch (error) {
        this.auth_message = error.response.data.error
      }

      if (this.auth_message) {
        alert(this.auth_message)
      }
      this.auth_message = ''
    },
    
    // To delete all favorites
    async deleteFavorites() {
      try {
        await Api.delete('/favorites/collection')
      } catch (error) {
        this.delete_message = error.response.data.error
      }

      if (this.delete_message) {
        alert(this.delete_message)
      }
    }
  },
  beforeMount() {
    this.checkUser()
  }
}
</script>
