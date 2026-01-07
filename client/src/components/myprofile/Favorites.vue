<template>
  <b-container class="text-center" style="align-items: center;">
    <h1 class="display-5 fw-bold">My favorites</h1>
    <p class="fs-4">All your favorites collected in your lists!</p>

    <b-container fluid>
      <favorite-lists />
    </b-container>
  </b-container>
</template>

<script>
import FavoriteLists from '@/components/favorites/FavoriteLists.vue'

export default {
  name: 'favorites',
  components: { FavoriteLists }
}
</script>
