<template>
  <div id="app">
    <nav-bar></nav-bar>
    <router-view/>
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
</script>

<style>
/* The root selector is used to declare global variables. Here we declare the color palette for the website.
For more information on variables: https://www.w3schools.com/css/css3_variables.asp */
:root[data-theme="light"] {
  --text: #02162c;
  --text-reversed:#d3e7fd;
  --background: #e1f0fe;
  --primary: #75b1ff;
  --secondary: #c058f9;
  --accent: #8801b2;
}
:root[data-theme="dark"] {
  --text: #d3e7fd;
  --text-reversed:#02162c;
  --background: #01101e;
  --primary: #003c8a;
  --secondary: #6f06a7;
  --accent: #d54dfe;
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
