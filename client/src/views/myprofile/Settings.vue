<template>
  <div>
    <ProfileNavBar></ProfileNavBar>
    <h1 class="display-5 fw-bold">My favorites</h1>
    <p class="fs-4">All your favorites collected in your lists!</p>
  </div>
</template>

<script>
import ProfileNavBar from '@/components/ProfileNavBar.vue';

export default {
  name: 'settings',
  components: { ProfileNavBar },
}
</script>
