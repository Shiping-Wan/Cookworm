<template>
  <b-container>
    <b-row class="mx-auto my-2 border-top pt-2">
      <!-- Flavor -->
      <h6>Community Flavor Votes</h6>

      <div v-if="topFlavors.length === 0" class="text-muted">
        No votes yet
      </div>

      <div v-for="item in topFlavors" :key="item.id">
        {{ item.name }} — {{ item.percent }}%
      </div>

      <b-form-radio-group id="radio-group" v-show="allowVote" v-model="selectedFlavor" class="mt-2">
        <b-form-radio id="radio-button" v-for="flavor in flavors" :key="flavor._id" :value="flavor._id">
          {{ capitalize(flavor.flavor) }}
        </b-form-radio>
      </b-form-radio-group>
    </b-row>

    <b-row class="mx-auto my-2 border-top pt-2">
      <!-- Texture -->
      <h6>Community Texture Votes</h6>

      <div v-if="topTextures.length === 0" class="text-muted">
        No votes yet
      </div>

      <div v-for="item in topTextures" :key="item.id">
        {{ item.name }} — {{ item.percent }}%
      </div>

      <b-form-radio-group id="radio-group" v-show="allowVote" v-model="selectedTexture" class="mt-2">
        <b-form-radio id="radio-button" v-for="texture in textures" :key="texture._id" :value="texture._id">
          {{ capitalize(texture.texture) }}
        </b-form-radio>
      </b-form-radio-group>
    </b-row>

    <b-row class="mx-auto my-2 border-top pt-2">
      <!-- Submit -->
      <b-button
        id="vote"
        class="mt-2"
        @click="submitVote"
        v-show="allowVote"
        v-if="!previouslyVoted"
        :disabled="!selectedFlavor && !selectedTexture"
      >
        Submit Vote
      </b-button>

      <b-button
        id="vote"
        class="mt-2"
        @click="submitVote"
        v-show="allowVote"
        v-else
        :disabled="!selectedFlavor && !selectedTexture"
      >
        Change Vote
      </b-button>
    </b-row>
  </b-container>
</template>

<script>
import { Api } from '@/Api.js'
import { io } from 'socket.io-client'

export default {
  name: 'VoteContainer',

  // Props is a component that declares which external values the component accepts
  // For each property in the declaration, the key is the name of that prop,
  // and the value could contain the expected type and/or other constraints.
  // https://vuejs.org/guide/components/props
  props: {
    contentType: {
      type: String,
      required: true
    },
    contentId: {
      type: Number,
      required: true
    },
    allowVote: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      flavors: [],
      textures: [],
      voteStats: {
        flavors: {},
        textures: {},
        totalVotes: 0
      },
      selectedFlavor: null,
      selectedTexture: null,
      socket: null,
      previouslyVoted: false
    }
  },

  computed: {
    topFlavors() {
      return this.computeTop(this.voteStats.flavors, this.flavors, 'flavor')
    },
    topTextures() {
      return this.computeTop(this.voteStats.textures, this.textures, 'texture')
    }
  },

  methods: {
    // Helper functions
    capitalize(str) {
      if (!str) {
        return ''
      }
      return str.charAt(0).toUpperCase() + str.slice(1)
    },

    getTotalVotes(votes) {
      if (!votes) {
        return 0
      }

      let total = 0
      const values = Object.values(votes)

      for (let i = 0; i < values.length; i++) {
        total += values[i]
      }

      return total
    },

    sortVotes(votes) {
      if (!votes) {
        return []
      }

      const entries = Object.entries(votes)
      entries.sort(function (itemA, itemB) {
        return itemB[1] - itemA[1]
      })

      return entries
    },

    resolveNameById(list, id, key) {
      for (let i = 0; i < list.length; i++) {
        if (list[i]._id === id) {
          return this.capitalize(list[i][key])
        }
      }
      return 'Unknown'
    },

    buildDisplay(entries, list, key, total) {
      const result = []

      for (let i = 0; i < entries.length; i++) {
        const id = entries[i][0]
        const count = entries[i][1]

        const name = this.resolveNameById(list, id, key)
        const percent = ((count / total) * 100).toFixed(1)

        result.push({
          id,
          name,
          percent
        })
      }

      return result
    },

    // Compute the top 3 voted flavors/textures with percentage
    computeTop(votes, list, key) {
      const total = this.getTotalVotes(votes)

      if (total === 0) {
        return []
      }

      const sorted = this.sortVotes(votes)
      const topThree = sorted.slice(0, 3)

      return this.buildDisplay(
        topThree,
        list,
        key,
        total
      )
    },

    async submitVote() {
      try {
        const endpoint = `/${this.contentType}/${this.contentId}/votes`

        await Api.post(endpoint, {
          flavorId: this.selectedFlavor,
          textureId: this.selectedTexture
        })

        this.previouslyVoted = true
      } catch (err) {
        alert(err.response?.data?.error || 'Failed to submit vote')
      }
    }
  },

  async mounted() {
    try {
      // Load the list of flavors/textures users can vote on
      const [flavorRes, textureRes] = await Promise.all([
        Api.get('/flavors'),
        Api.get('/textures')
      ])

      this.flavors = flavorRes.data.flavors
      this.textures = textureRes.data.textures

      // Load initial vote stats
      if (this.contentType === 'texts') {
        const response = await Api.get(`/texts/${this.contentId}`)
        this.voteStats = response.data.text.voteStats
      } else {
        const response = await Api.get(`/recipes/${this.contentId}`)
        this.voteStats = response.data.recipe.voteStats
      }

      if (this.allowVote === true) {
        // Load a user's previous vote history. If there is none, backend will return `null`.
        const voteRes = await Api.get(`/${this.contentType}/${this.contentId}/my-votes`)
        this.selectedFlavor = voteRes.data.flavor
        this.selectedTexture = voteRes.data.texture

        if (this.selectedFlavor !== null && this.selectedTexture !== null) {
          this.previouslyVoted = true
        } else {
          this.previouslyVoted = false
        }
      }

      this.socket = io('http://localhost:3000', { withCredentials: true })

      this.socket.emit(
        'join-content',
        `${this.contentType}:${this.contentId}`
      )

      this.socket.on('vote:update', stats => {
        this.voteStats = stats
      })
    } catch (err) {
      console.error(err)
    }
  },

  beforeUnmount() {
    if (this.socket) {
      this.socket.disconnect()
    }
  }
}
</script>

<style scoped>
#vote{
  color: var(--text);
  background-color: var(--primary);
  border-color: var(--primary);
  transition: 0.5s;
}

#vote:hover{
  color: var(--text-reversed);
  background-color: var(--accent);
  border-color: var(--accent);
  transform: scale(1.1);
}

#radio-group :deep(#radio-button) {
  background-color: var(--secondary);
  border-color: var(--secondary);
  transition: 0.3s
}

#radio-group :deep(#radio-button):checked {
  background-color: var(--accent);
  border-color: var(--accent);
}

#radio-group :deep(#radio-button):hover {
  cursor: pointer;
}
</style>
