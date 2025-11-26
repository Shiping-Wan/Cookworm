<template>
  <b-navbar toggleable="lg" type="light" variant="secondary">
    <b-navbar-brand to="/">Cookworm</b-navbar-brand>

    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
      <b-collapse id="nav-collapse" is-nav>

      <b-navbar-nav class="ms-auto">
        <b-nav-item to="/profile">My profile</b-nav-item>

        <b-button-group>
          <b-button to="/signup" target="_self" variant="info">Sign up</b-button>
          <b-button to="/login" target="_self" variant="primary">Log in</b-button>
        </b-button-group>

        <b-nav-form>
          <b-form-input size="sm" class="mx-sm-2" placeholder="search"></b-form-input>
          <b-button to="/search" size="sm" class="my-2 my-sm-0" type="submit">enter</b-button>
        </b-nav-form>
        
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
