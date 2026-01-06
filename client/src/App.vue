<template>
  <div id="app">
    <NavBar></NavBar>
    <!-- Ensures this NavBar only shows for the profile section -->
    <ProfileNavBar v-if="$route.meta.showProfileNavBar"></ProfileNavBar>
    <router-view/>
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import ProfileNavBar from './components/ProfileNavBar.vue';

export default {
  name: 'app',
  components: {
    NavBar,
    ProfileNavBar
  }
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
