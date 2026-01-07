<template>
  <b-container>
    <h1 id="title" class="display-5 fw-bold">Sign up</h1>
    <p id="subtitle" class="fs-4">Please enter your credentials to sign up</p>

    <b-form @submit.prevent="postUser">
    <!-- Email input -->
      <b-form-group
        id="emailInput"
        class="mx-5 my-3"
        label="Please input a valid email"
        label-for="input-email"
        :state="stateEmail"
      >
        <b-form-input id="input-email" v-model="email" placeholder="email" type="email" :state="stateEmail"></b-form-input>
      </b-form-group>

      <!-- Password input -->
      <b-form-group
        id="passwordInput"
        class="mx-5 my-3"
        label="Please input a password that is at least 8 characters long"
        label-for="input-password"
        :state="statePassword"
      >
        <b-form-input id="input-password" v-model="password" placeholder="password" type="password" :state="statePassword"></b-form-input>
      </b-form-group>

      <!-- Username input -->
      <b-form-group
        id="usernameInput"
        class="mx-5 my-3"
        label="Please input your desired username"
        label-for="input-username"
        :state="stateUsername"
      >
        <b-form-input id="input-username" v-model="username" placeholder="username" :state="stateUsername"></b-form-input>
      </b-form-group>

      <!-- To click when finished inputting credentials -->
      <b-button id="register" type="submit" variant="info" class="mx-1 my-2">Register</b-button>

      <p v-show="message.length">{{ message }}</p>
      <p v-show="verifiedEmail && verifiedPassword && verifiedUsername">Thank you, you have been successfully signed up!</p>
    </b-form>

    <div>
      <b-link id="link" to="/login" target="_self">Already registered? Click here to log in!</b-link>
    </div>
  </b-container>
</template>

<script>
import { Api } from '@/Api.js'

export default {
  name: 'signup',
  data() {
    return {
      email: '',
      password: '',
      username: '',
      message: '', // The error message

      // The check if the user has been successfully added
      verifiedEmail: null,
      verifiedPassword: null,
      verifiedUsername: null
    }
  },
  methods: {
    // To create a new user with the input
    async postUser() {
      try {
        await Api.post('/users', {
          email: this.email,
          password: this.password,
          username: this.username
        })
        this.message = ''
        this.verifiedEmail = true
        this.verifiedPassword = true
        this.verifiedUsername = true
      } catch (error) {
        this.message = error.response.data.error
      }
    }
  },
  // Checks if input is correct
  computed: {
    stateEmail() {
      if (this.message === 'Missing email!' || this.message === 'Invalid email!' || this.message === 'User already exists!') {
        this.verifiedEmail = false
      } else if (this.verifiedEmail !== true) {
        this.verifiedEmail = null
      }

      return this.verifiedEmail
    },
    statePassword() {
      if (this.message === 'Missing password!' || this.message === 'Password must be at least 8 characters long!') {
        this.verifiedPassword = false
      } else if (this.verifiedPassword !== true) {
        this.verifiedPassword = null
      }

      return this.verifiedPassword
    },
    stateUsername() {
      if (this.message === 'Missing username!' || this.message === 'Username cannot be longer than 20 characters!') {
        this.verifiedUsername = false
      } else if (this.verifiedUsername !== true) {
        this.verifiedUsername = null
      }

      return this.verifiedUsername
    },
    invalidFeedbackEmail() {
      if (this.verifiedEmail === false && this.message) {
        return this.message
      }

      return null
    },
    invalidFeedbackPassword() {
      if (this.verifiedPassword === false && this.message) {
        return this.message
      }

      return null
    },
    invalidFeedbackUsername() {
      if (this.verifiedUsername === false && this.message) {
        return this.message
      }

      return null
    }
  }
}
</script>

<style>
/* Multiple stylings here are used for both the sign up and login page, why the style is not scoped. */
#input-email, #input-password, #input-username{
  color: var(--text);
  background-color: var(--primary);
  border-color: var(--primary);
}

#input-email::placeholder, #input-password::placeholder, #input-username::placeholder{
  color: var(--text);
}

#register, #login, #profile-button{
  color: var(--text);
  background-color: var(--secondary);
  border-color: var(--secondary);
  transition: 0.5s;
}

#register:hover, #login:hover, #profile-button:hover{
  color: var(--text-reversed);
  background-color: var(--accent);
  border-color: var(--accent);
  transform: scale(1.1);
}

#link {
  color: var(--text);
  transition: 0.5s
}

#link:hover{
  color: var(--accent);
  font-size: 110%;
}

/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #input-email, #input-password, #input-username, #register, #login, #profile-button, #link{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }

  #link:hover{
    font-size: 140%;
  }
}
</style>
