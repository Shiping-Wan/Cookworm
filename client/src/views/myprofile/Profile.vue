<template>
  <div>
    <ProfileNavBar></ProfileNavBar>
    <h1 class="display-5 fw-bold">My Profile</h1>
    <p class="fs-4">Weclome {{ username }}!</p>
  </div>
</template>

<script>
import { Api } from '@/Api.js'
import ProfileNavBar from '@/components/ProfileNavBar.vue';
import router from '@/router';

export default {
  name: 'profile',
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
        this.email = res.data.email
        this.username = res.data.username
        this.password = res.data.password
      } catch (error) {
        this.message = error.response.data.error
      }

      if (this.message.length > 0 || this.email.length === 0) {
        router.push('/login')
      }
    }
  },
  beforeMount() {
    this.email = ''
    this.message = ''
    this.checkUser()
  }
}
</script>
