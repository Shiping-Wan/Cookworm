<template>
  <b-container class="mt-4">
    <h3>Text Editor</h3>
    <b-form @submit.prevent="savePut">

      <b-form-group label=" Text Title">
        <b-form-input v-model="form.textTitle" required />
      </b-form-group>

      <b-form-group label="Text Body">
        <b-form-textarea rows="8" v-model="form.textBody" required />
      </b-form-group>

      <b-form-group label="Release Date">
        <b-form-input v-model="form.releaseDate" type="date" :max="maxDate"/>
      </b-form-group>

      <!-- Flavor selection -->
      <b-form-group label="Flavors">
        <b-form-checkbox-group v-model="form.flavorProfiles">
          <b-form-checkbox
            v-for="flavor in flavors"
            :key="flavor._id"
            :value="flavor._id"
          >
            {{ flavor.flavor }}
          </b-form-checkbox>
        </b-form-checkbox-group>
      </b-form-group>

      <!-- Texture selection -->
      <b-form-group label="Textures">
        <b-form-checkbox-group v-model="form.textures">
          <b-form-checkbox
            v-for="texture in textures"
            :key="texture._id"
            :value="texture._id"
          >
            {{ texture.texture }}
          </b-form-checkbox>
        </b-form-checkbox-group>
      </b-form-group>

      <!-- Save changes button -->
      <b-button
        type="submit"
        variant="success"
        :disabled="saving || !hasValidTags"
      >
        Save Changes
      </b-button>

      <!-- Discard changes button -->
      <b-button
        class="ml-2"
        variant="danger"
        @click.prevent="discardChanges"
      >
        Discard Changes
      </b-button>

    </b-form>
  </b-container>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'TextEditor',

  data() {
    return {
      saving: false,
      // Available flavor options
      flavors: [],

      // Available texture options
      textures: [],

      // maxDate = today's date
      maxDate: new Date().toISOString().split('T')[0],

      // Main text form
      form: {
        textTitle: '',
        textBody: '',
        releaseDate: null,
        flavorProfiles: [], // Selected flavor IDs
        textures: [] // Selected texture IDs
      }
    }
  },

  computed: {
    hasValidTags() {
      return (
        Array.isArray(this.form.flavorProfiles) &&
        this.form.flavorProfiles.length > 0 &&
        Array.isArray(this.form.textures) &&
        this.form.textures.length > 0
      )
    }
  },

  async mounted() {
    // Load flavors and textures
    this.flavors = (await Api.get('/flavors')).data.flavors
    this.textures = (await Api.get('/textures')).data.textures

    // Check if the user is in edit mode
    if (this.$route.params.id) {
      // Fetch existing text data
      const res = await Api.get(`/texts/${this.$route.params.id}`)
      const text = res.data.text

      // Populate form
      this.form = {
        textTitle: text.textTitle,
        textBody: text.textBody,
        releaseDate: text.releaseDate.substring(0, 10),
        flavorProfiles: text.flavorProfiles.map(flavor => flavor._id),
        textures: text.textures.map(texture => texture._id)
      }
    }
  },

  methods: {
    // Save using POST or PUT
    async savePut() {
      if (!this.hasValidTags) {
        alert('Please select at least one flavor and one texture.')
        return
      }

      this.saving = true
      let url
      let method

      if (this.$route.params.id) {
        url = `/texts/${this.$route.params.id}`
        method = 'put'
      } else {
        url = '/texts'
        method = 'post'
      }

      await Api[method](url, this.form)

      // Notify user
      alert('Saved successfully!')
      this.$router.push('/ProfileNavBar')
    },

    discardChanges() {
      alert('Changes have been discarded.')
      this.$router.push('/ProfileNavBar')
    }
  }
}
</script>
