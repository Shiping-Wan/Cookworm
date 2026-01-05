<template>
  <div id="sidebar" class="vh-100">
    <b-nav vertical pills>
      <b-nav-item to="/profile">My profile</b-nav-item>
      <b-nav-item to="/settings">Settings</b-nav-item>
      <b-nav-item to="/favorites">Favorites</b-nav-item>
    </b-nav>
  </div>
</template>

<script>
export default {
  name: 'profileNavBar'
}
</script>

<style>

#sidebar{
  width: 20%;
  background-color: mediumturquoise;
}

</style>
