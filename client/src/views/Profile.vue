<template>
  <!-- Page screen if user is logged in -->
  <div v-if="userID.length">

    <ul class="nav nav-pills nav-stacked">
      <li role="presentation" class="active"><a href="#">Home</a></li>
      <li role="presentation"><a href="#">Profile</a></li>
      <li role="presentation"><a href="#">Messages</a></li>
    </ul>

    <b-container fluid>
      <favorite-lists />
    </b-container>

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
import FavoriteLists from '@/components/favorites/FavoriteLists.vue'

export default {
  name: 'profile',
  data() {
    return {
      userID: '',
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
        this.userID = res.data.user

        const resUser = await Api.get('users/' + this.userID)
        this.email = resUser.data.email
        this.username = resUser.data.username
      } catch (error) {
        this.message = error.response.data.error
      }
    },
    async hide() {
      //
    }
  },
  components: { FavoriteLists },
  beforeMount() {
    this.userID = ''
    this.message = ''
    this.checkUser()
  }
}
</script>
