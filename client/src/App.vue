<template>
  <div id="app">
    <NavBar></NavBar>
    <router-view/>
  </div>
</template>

<script>
// eslint-disable-next-line no-unused-vars
import NavBar from './components/NavBar.vue'

export default {
  name: 'app',
  components: {
    NavBar
  }
}
</script>

<style>
/* The root selector is used to declare global variables. Here we declare the color palette for the website.
For more information on variables: https://www.w3schools.com/css/css3_variables.asp */
:root[data-theme="light"] {
  --text: #02162c;
  --text-reversed:#d3e7fd;
  --background: #e1f0fe;
  --primary: #75b1ff;
  --secondary: #cc7bf9;
  --accent: #5e009d;
}
:root[data-theme="dark"] {
  --text: #d3e7fd;
  --text-reversed:#02162c;
  --background: #01101e;
  --primary: #520075;
  --secondary: #00345c;
  --accent: #33e0ff;
}

#app {
  font-family: "Roboto", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: var(--text);
  background-color: var(--background);
}
</style>
