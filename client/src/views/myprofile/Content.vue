<template>
  <div>
    <h1 class="display-5 fw-bold">My content</h1>
    <p class="fs-4">All your works to be edited and written!</p>
  </div>
</template>

<script>
import { Api } from '@/Api.js'
import router from '@/router'

export default {
  name: 'content',
  data() {
    return {
      message: ''
    }
  },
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
