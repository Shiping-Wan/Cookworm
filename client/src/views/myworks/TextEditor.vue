<template>
  <b-container id="editor" class="mt-4">
    <h2 id="title">Text Editor</h2>
    <b-form @submit.prevent="savePut">

      <b-form-group label=" Text Title">
        <b-form-input id="text-area" v-model="form.textTitle" required />
      </b-form-group>

      <b-form-group label="Text Body">
        <b-form-textarea id="text-area" rows="8" v-model="form.textBody" required />
      </b-form-group>

      <b-form-group label="Release Date">
        <b-form-input id="text-area" v-model="form.releaseDate" type="date" :max="maxDate"/>
      </b-form-group>

      <!-- Flavor selection -->
      <b-form-group label="Flavors">
        <b-form-checkbox-group v-model="form.flavorProfiles">
          <b-form-checkbox
            id="checkbox-button"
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
            id="checkbox-button"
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
        id="profile-button"
        type="submit"
        class="my-2 mx-2"
        :disabled="saving || !hasValidTags"
      >
        Save Changes
      </b-button>

      <!-- Discard changes button -->
      <b-button
        id="profile-button"
        class="ml-2 my-2 mx-2"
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
        releaseDate: undefined,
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
      this.$router.push('/profile')
    },

    discardChanges() {
      alert('Changes have been discarded.')
      this.$router.push('/profile')
    }
  }
}
</script>

<style>
/* These stylings are used for both the text and recipe editor */

/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #editor{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }
}

#text-area {
  color: var(--text);
  background-color: var(--primary);
  border-color: var(--primary)
}

#checkbox-button {
  background-color: var(--primary);
  border-color: var(--primary);
  transition: 0.3s
}

#checkbox-button:checked {
  background-color: var(--accent);
  border-color: var(--accent);
}

#checkbox-button:hover {
  cursor: pointer;
}
</style>
