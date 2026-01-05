<template>
  <div>
    <ProfileNavBar></ProfileNavBar>
    <h1 class="display-5 fw-bold">My Profile</h1>
    <p class="fs-4">Welcome {{ username }}!</p>
  </div>
</template>

<script>
import { Api } from '@/Api.js'
import ProfileNavBar from '@/components/ProfileNavBar.vue';
import router from '@/router';

export default {
  name: 'profile',
  components: { ProfileNavBar },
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
        this.message = res.data.message
        this.email = res.data.email
        this.username = res.data.username
        this.password = res.data.password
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
