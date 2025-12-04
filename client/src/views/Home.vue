<template>
  <div>
    <h1 class="display-5 fw-bold">Cookworm</h1>
    <p class="fs-4">Welcome to Cookworm, your recipes and reading website</p>

    <!-- Large search bar -->
    <b-nav-form class="w-50 mx-auto">
      <b-form-input size="lg" class="mx-sm-2" placeholder="search"></b-form-input>
      <b-button to="/search" size="lg" class="my-2 my-sm-0" type="submit">enter</b-button>
    </b-nav-form>

    <b-card title="About us" style="max-width: 40rem;" class="w-50 my-2 mx-auto">
      <b-card-text>
        Cooking and reading to your heart's content.<br/>
        Find recipes that match the mood of what you are reading. Read what matches the food you are eating.
      </b-card-text>
    </b-card>
  </div>
</template>

<script>
export default {
  name: 'home'
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
