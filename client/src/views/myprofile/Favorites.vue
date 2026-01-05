<template>
  <div>
    <ProfileNavBar></ProfileNavBar>
    <h1 class="display-5 fw-bold">My favorites</h1>
    <p class="fs-4">All your favorites collected in your lists!</p>

    <b-container fluid>
        <favorite-lists />
    </b-container>
  </div>
</template>

<script>
import FavoriteLists from '@/components/favorites/FavoriteLists.vue'
import ProfileNavBar from '@/components/ProfileNavBar.vue';

export default {
  name: 'favorites',
  components: {
    FavoriteLists,
    ProfileNavBar
  }
}
</script>
