<template>
  <div>
    <h1 id="title" class="display-5 fw-bold">My Profile</h1>
    <p id="subtitle" class="fs-4">To edit user account: Please enter your new username or password (or both)</p>

    <div>
      <b-form @submit.prevent="editUser">
        <!-- Username input -->
        <b-form-group
          id="usernameInput"
          class="mx-5 my-3"
          label="New username"
          label-for="input-username"
          valid-feedback="Thank you, you have successfully updated your account!"
          :invalid-feedback="invalidFeedbackUsername"
          :state="stateUsername"
        >
          <b-form-input id="input-username" v-model="username" placeholder="username" :state="stateUsername"></b-form-input>
        </b-form-group>

        <!-- Password input -->
        <b-form-group
          id="passwordInput"
          class="mx-5 my-3"
          label="New password"
          label-for="input-password"
          valid-feedback="Thank you, you have successfully updated your account!"
          :invalid-feedback="invalidFeedbackPassword"
          :state="statePassword"
        >
          <b-form-input id="input-password" v-model="password" placeholder="password" type="password" :state="statePassword"></b-form-input>
        </b-form-group>

        <!-- To click when finished inputting credentials -->
        <b-button id="profile-button" type="submit" class="mx-1 my-2">
          Enter
        </b-button>
      </b-form>
    </div>
  </div>
</template>

<script>
import { Api } from '@/Api.js'

export default {
  name: 'profile',
  data() {
    return {
      userID: '',
      username: '',
      password: '',
      patchMessage: '', // The error message if patch fails

      // The check if the user account has been successfully updated
      verifiedUsername: null,
      verifiedPassword: null
    }
  },
  methods: {
    // To get the user's ID
    async checkUser() {
      try {
        const res = await Api.get('/auth')
        this.userID = res.data.userID
      } catch (error) {
        console.error(error.response.data.error)
      }
    },

    // To change the user's username and/or password
    async editUser() {
      try {
        await Api.patch('/users/' + this.userID, {
          username: this.username,
          password: this.password
        })

        this.patchMessage = ''
        this.verifiedUsername = true
        this.verifiedPassword = true
      } catch (error) {
        this.patchMessage = error.response.data.error
      }

      this.username = ''
      this.password = ''
    }
  },
  // Checks if input is correct
  computed: {
    stateUsername() {
      if (this.patchMessage === 'Username cannot be longer than 20 characters!') {
        this.verifiedUsername = false
      } else if (this.verifiedUsername !== true) {
        this.verifiedUsername = null
      }

      return this.verifiedUsername
    },
    statePassword() {
      if (this.patchMessage === 'Password must be at least 8 characters long!') {
        this.verifiedPassword = false
      } else if (this.verifiedPassword !== true) {
        this.verifiedPassword = null
      }

      return this.verifiedPassword
    },

    invalidFeedbackUsername() {
      if (this.verifiedUsername === false && this.patchMessage) {
        return this.patchMessage
      }

      return null
    },
    invalidFeedbackPassword() {
      if (this.verifiedPassword === false && this.patchMessage) {
        return this.patchMessage
      }

      return null
    }
  },

  beforeMount() {
    this.checkUser()
  }
}
</script>
