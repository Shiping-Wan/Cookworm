<template>
  <b-navbar id="navbar" toggleable="lg">

    <b-navbar-brand id="home" to="/">Cookworm</b-navbar-brand>
    <b-navbar-nav class="me-auto">
      <b-button v-show="isLight" id="navbar-button" @click="switchTheme"><i class="bi bi-moon-fill"></i></b-button>
      <b-button v-show="isDark" id="navbar-button" @click="switchTheme"><i class="bi bi-sun-fill"></i></b-button>
    </b-navbar-nav>

    <!-- Adjusts NavBar when screen is small -->
    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
    <b-collapse id="nav-collapse" is-nav>

      <b-navbar-nav>
        <!-- For future: Remove profile button to be replaced by SignUp & LogIn buttons after logging in -->
        <b-button id="navbar-button" to="/profile" class="mx-1">My profile</b-button>
        <b-button id="navbar-button" @click="resetSearch" to="/search" class="mx-1">Search</b-button>
      </b-navbar-nav>

      <!-- SignUp & LogIn buttons, formatted to the right side of the NavBar -->
      <b-navbar-nav class="ms-auto">
        <b-button-group>
          <b-button id="navbar-button" to="/signup">Sign up</b-button>
          <b-button id="navbar-button" to="/login">Log in</b-button>
        </b-button-group>
      </b-navbar-nav>

    </b-collapse>
  </b-navbar>
</template>

<script>
export default {
  name: 'navbar',

  data() {
    return {
      isLight: false,
      isDark: false
    }
  },

  methods: {
    switchTheme() {
      const container = document.getElementById('web-page')
      const currentTheme = localStorage.theme

      if (currentTheme === 'light') {
        container.setAttribute('data-theme', 'dark')
        localStorage.theme = 'dark'
        this.isLight = false
        this.isDark = true
      } else {
        container.setAttribute('data-theme', 'light')
        localStorage.theme = 'light'
        this.isLight = true
        this.isDark = false
      }
    },

    initializeTheme() {
      if (!localStorage.theme) {
        localStorage.theme = 'light'
      } else if (localStorage.theme === 'dark') {
        const container = document.getElementById('web-page')
        container.setAttribute('data-theme', 'dark')
      }
    },

    initializeButton() {
      if (localStorage.theme === 'dark') {
        this.isLight = false
        this.isDark = true
      } else {
        this.isLight = true
        this.isDark = false
      }
    },

    resetSearch() {
      localStorage.removeItem('lastSearch')
    }
  },

  beforeMount() {
    this.initializeTheme()
    this.initializeButton()
  }
}
</script>

<style>
/* Breakpoint for the size the navbar collapses at */
@media only screen and (max-width: 992px) {
  #navbar-button{
    margin: 10px 5px 5px 5px;
  }
}

/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #home, #navbar-button{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }
}

#navbar{
  background-color: var(--primary);
}

#home{
  color: transparent;
  background-clip: text;
  font-weight: bold;
  font-style: italic;
  -webkit-text-stroke-width: 0.5px;
  -webkit-text-stroke-color: var(--accent);
  transition: 0.5s;
}

[data-theme="dark"] #home {
  background-image: linear-gradient(to right, var(--secondary), var(--accent));
}

[data-theme="light"] #home {
  background-image: linear-gradient(to right, var(--accent), var(--secondary));
}

#home:hover{
  color: var(--accent);
}

#navbar-button{
  color: var(--text);
  background-color: var(--secondary);
  border-color: var(--secondary);
  transition: 0.5s;
}

#navbar-button:hover{
  color: var(--text-reversed);
  background-color: var(--accent);
  border-color: var(--accent);
  transform: scale(1.05);
}
</style>
