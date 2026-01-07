<template>
  <b-container id="editor" class="mt-4">
    <h2 id="title">Recipe Editor</h2>
    <b-form @submit.prevent="savePut">

      <b-form-group label="Recipe Title">
        <b-form-input id="text-area" v-model="form.recipeTitle" required />
      </b-form-group>

      <b-form-group label="Ingredients (one per line)">
        <b-form-textarea
          rows="5"
          id="text-area"
          v-model="ingredientsText"
          required
        />
      </b-form-group>

      <b-form-group label="Instructions">
        <b-form-textarea id="text-area" rows="6" v-model="form.instructions" required />
      </b-form-group>

      <b-form-group label="Duration (in minutes)">
        <b-form-input
          type="number"
          id="text-area"
          min="0"
          step="1"
          v-model.number="form.duration"
        />
      </b-form-group>

      <b-form-group label="Difficulty">
        <b-form-textarea id="text-area" v-model="form.difficulty"/>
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
        type="submit"
        class="my-2 mx-2"
        id="profile-button"
        :disabled="saving || !hasValidTags"
      >
        Save Changes
      </b-button>

      <!-- Discard changes button -->
      <b-button
        class="ml-2 my-2 mx-2"
        id="profile-button"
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
  name: 'RecipeEditor',

  data() {
    return {
      saving: false,
      // Available flavors options
      flavors: [],

      // Available textures options
      textures: [],

      // IngredientsText in a string joined by new line
      ingredientsText: '',

      // Main recipe form
      form: {
        recipeTitle: '',
        ingredients: [],
        instructions: '',
        duration: 0,
        difficulty: '',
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
      // Fetch existing recipe data
      const res = await Api.get(`/recipes/${this.$route.params.id}`)
      const recipe = res.data.recipe

      // Populate form
      this.form = {
        recipeTitle: recipe.recipeTitle,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        duration: recipe.duration,
        difficulty: recipe.difficulty,
        flavorProfiles: recipe.flavorProfiles.map(flavor => flavor._id),
        textures: recipe.textures.map(texture => texture._id)
      }
      // Convert ingredients array to text
      this.ingredientsText = recipe.ingredients.join('\n')
    }
  },

  watch: {
    // Watch ingredients textarea
    ingredientsText(val) {
      // Convert string into array
      this.form.ingredients = val.split('\n').filter(Boolean)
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
        url = `/recipes/${this.$route.params.id}`
        method = 'put'
      } else {
        url = '/recipes'
        method = 'post'
      }

      await Api[method](url, this.form)

      // Notify user
      alert('Saved successfully!')
      this.$router.push('/profile')
    },

    discardChanges() {
      // Restore ingredients text
      this.ingredientsText = this.form.ingredients.join('\n')

      alert('Changes have been discarded.')
      this.$router.push('/profile')
    }
  }
}
</script>
