<template>
  <b-navbar toggleable="lg" type="light" variant="secondary">
    <!-- For future: Replace with website logo -->
    <b-navbar-brand to="/">Cookworm</b-navbar-brand>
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
.btn_message {
  margin-bottom: 1em;
}
</style>
