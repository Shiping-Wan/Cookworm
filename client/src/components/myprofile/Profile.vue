<template>
  <div>
    <h1 class="display-5 fw-bold">My Profile</h1>
    <p class="fs-4">Welcome {{ old_username }}!</p>

    <div>
      <p class="fs-4">To edit user account: Please enter your new username or password (or both)</p>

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
          <b-button type="submit" variant="info" class="mx-1 my-2">
            Enter
          </b-button>
        </b-form>
      </div>  
    </div>

    <div>
      <b-button class="mx-3 my-2" @click="deleteAccount">Delete account</b-button>
    </div>
  </div>
</template>

<script>
import { Api } from '@/Api.js'
import router from '@/router'

export default {
  name: 'profile',
  data() {
    return {
      userID: '',
      username: '',
      old_username: '',
      password: '',
      auth_message: '', // To check if user is logged in
      delete_message: '', // Error message if deleting user account fails
      message: '', // Error message if getting the username fails
      patch_message: '', // The error message if patch fails

      // The check if the user has been successfully added
      verifiedUsername: null,
      verifiedPassword: null
    }
  },
  methods: {
    // To check if the user is logged in
    async checkUser() {
      try {
        const res = await Api.get('/users/auth')
        this.auth_message = res.data.message
        this.userID = res.data.userID

        try {
          const response = await Api.get('/user/' + this.userID)
          this.old_username = response.data.username
        } catch (error) {
          this.message = error.response.data.error
        }
      } catch (error) {
        this.auth_message = error.response.data.error
      }

      if (this.auth_message !== "User is logged in!") {
        router.push('/login')
      }
      this.auth_message = ''
    },

    // To delete the user's account
    async deleteAccount() {
      try {
        await Api.delete('/users/' + this.userID)
      } catch (error) {
        this.delete_message = error.response.data.error
      }

      if (this.delete_message.length > 0) {
        alert(this.delete_message)
      } else {
        alert("Successfully deleted user account!")
        router.push('/')
      }
    },

    // To change the user's username and/or password
    async editUser() {
      try {
        await Api.patch('/users/' + this.userID, {
          username: this.username || this.old_username,
          password: this.password
        })

        this.patch_message = ''
        this.verifiedUsername = true
        this.verifiedPassword = true
      } catch (error) {
        this.patch_message = error.response.data.error
      }

      this.username = ''
      this.password = ''
    }
  },
  // Checks if input is correct
  computed: {
    stateUsername() {
      if (this.patch_message === 'Username cannot be longer than 20 characters!') {
        this.verifiedUsername = false
      } else if (this.verifiedUsername !== true) {
        this.verifiedUsername = null
      }

      return this.verifiedUsername
    },
    statePassword() {
      if (this.patch_message === 'Password must be at least 8 characters long!') {
        this.verifiedPassword = false
      } else if (this.verifiedPassword !== true) {
        this.verifiedPassword = null
      }

      return this.verifiedPassword
    },

    invalidFeedbackUsername() {
      if (this.verifiedUsername === false && this.patch_message) {
        return this.patch_message
      }

      return null
    },
    invalidFeedbackPassword() {
      if (this.verifiedPassword === false && this.patch_message) {
        return this.patch_message
      }

      return null
    }
  },

  beforeMount() {
    this.checkUser()
  }
}
</script>
