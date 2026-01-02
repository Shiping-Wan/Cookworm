<template>
  <b-navbar
    v-b-color-mode="'dark'"
    toggleable="lg"
    variant="primary"
  >
    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
    <b-collapse id="nav-collapse" is-nav>
      <b-navbar-nav class="ms-auto mb-2 mb-lg-0">
        <b-button to="/profile">My profile</b-button>
        <b-button to="/settings">Settings</b-button>
        <b-button to="/favorites">Favorites</b-button>
      </b-navbar-nav>
    </b-collapse>
  </b-navbar>
</template>

<script>
export default {
  name: 'profileNavBar'
}
</script>
