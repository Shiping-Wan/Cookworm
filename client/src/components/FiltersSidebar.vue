<template>
  <b-container>
    <BButton @click="toggleSidebar">Show OffCanvas</BButton>
    <BOffcanvas v-model="showSidebar">
       <b-card header="Filters" class="mb-3">
      <div>
        <h5>Flavors</h5>
        <b-form-checkbox-group v-model="selectedFlavors" stacked>
          <b-form-checkbox
            v-for="flavor in flavors"
            :key="flavor._id"
            :value="flavor.flavor"
          >
            {{ flavor.flavor.charAt(0).toUpperCase() + flavor.flavor.slice(1) }}
          </b-form-checkbox>
        </b-form-checkbox-group>
      </div>

      <div class="mt-3">
        <h5>Textures</h5>
        <b-form-checkbox-group v-model="selectedTextures" stacked>
          <b-form-checkbox
            v-for="texture in textures"
            :key="texture._id"
            :value="texture.texture"
          >
            {{ texture.texture.charAt(0).toUpperCase() + texture.texture.slice(1) }}
          </b-form-checkbox>
        </b-form-checkbox-group>
      </div>

      <div class="mt-3">
        <h5>Content Types</h5>
        <b-form-group v-slot="{ ariaDescribedby }">
          <b-form-radio v-model="selectedContent" :aria-describedby="ariaDescribedby" value="text">Texts</b-form-radio>
          <b-form-radio v-model="selectedContent" :aria-describedby="ariaDescribedby" value="recipe">Recipes</b-form-radio>
          <b-form-radio v-model="selectedContent" :aria-describedby="ariaDescribedby" value="both">Both Content Types</b-form-radio>
        </b-form-group>
      </div>
    </b-card>
    </BOffcanvas>
  </b-container>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'FiltersSidebar',

  data() {
    return {
      flavors: [],
      textures: [],
      selectedFlavors: [],
      selectedTextures: [],
      selectedContent: 'both',
      showSidebar: false
    }
  },

  watch: {
    selectedFlavors: 'emitFilters',
    selectedTextures: 'emitFilters',
    selectedContent: 'emitFilters'
  },

  methods: {
    emitFilters() {
      // This event will be received in Search.vue to update the content filtering,
      // and also send the updated filters over to Search.vue as an argument
      this.$emit('filtersChanged', {
        flavors: this.selectedFlavors,
        textures: this.selectedTextures,
        contentTypes: this.selectedContent
      })
    },

    toggleSidebar() {
      this.showSidebar = !this.showSidebar
    },

    async getFlavors() {
      try {
        const flavorResponse = await Api.get('/flavors')
        this.flavors = flavorResponse.data.flavors
      } catch (error) {
        console.error(error.response)
      }
    },

    async getTextures() {
      try {
        const textureResponse = await Api.get('/textures')
        this.textures = textureResponse.data.textures
      } catch (error) {
        console.error(error.response)
      }
    }
  },

  beforeMount() {
    this.getFlavors()
    this.getTextures()
  }
}
</script>

<style scoped>
h5 {
  font-weight: 600;
}
</style>
