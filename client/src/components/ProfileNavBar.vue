<template>
  <!-- #region template -->
  <b-navbar
    v-b-color-mode="'dark'"
    toggleable="lg"
    variant="primary"
    class="navbar-nav-scroll"
  >
    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
    <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav class="ms-auto mb-2 mb-lg-0">
        <b-nav-item to="/profile">profile</b-nav-item>
        <b-nav-item to="/settings">Settings</b-nav-item>
        <b-nav-item to="/favorites">Favorites</b-nav-item>
        </b-navbar-nav>
    </b-collapse>
  </b-navbar>
</template>

<script>
export default {
  name: 'profileNavBar'
}
</script>
