<template>
  <b-navbar id="navbar" toggleable="lg" type="light">
    <b-navbar-brand id="home" to="/">Cookworm</b-navbar-brand>
    <!-- Adjusts NavBar when screen is small -->
    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
    <b-collapse id="nav-collapse" is-nav>

      <b-navbar-nav>
        <!-- For future: Remove profile button to be replaced by SignUp & LogIn buttons after logging in -->
        <b-button to="/profile" target="_self" variant="warning" class="mx-1">My profile</b-button>
        <b-button to="/search" target="_self" variant="danger" class="mx-1">Search</b-button>
      </b-navbar-nav>

      <!-- SignUp & LogIn buttons, formatted to the right side of the NavBar -->
      <b-navbar-nav class="ms-auto">
        <b-button-group>
          <b-button to="/signup" target="_self" variant="info">Sign up</b-button>
          <b-button to="/login" target="_self" variant="primary">Log in</b-button>
        </b-button-group>
      </b-navbar-nav>

      </b-collapse>
  </b-navbar>
</template>

<script>
export default {
  name: 'navbar'
}
</script>

<style>
#navbar{
  background-color: var(--primary);
}

#home{
  background-image: linear-gradient(to right, var(--secondary), var(--accent));
  color: transparent;
  background-clip: text;
  font-weight: bold;
  font-style: italic;
  -webkit-text-stroke-width: 0.5px;
  -webkit-text-stroke-color: var(--accent);
  transition: 0.5s;
}

#home:hover{
  color: var(--accent);
}
</style>
