<template>
  <b-container fluid>
    <favorite-lists />
  </b-container>
</template>

<script>
import FavoriteLists from '@/components/favorites/FavoriteLists.vue'

export default {
  name: 'profile',
  components: { FavoriteLists }
}
</script>
