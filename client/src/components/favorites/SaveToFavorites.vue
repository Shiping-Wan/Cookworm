<template>
  <b-container>
    <b-row class="mx-auto my-2 border-top pt-2">
      <b-button id="save" @click="open">Save this to your favorites!</b-button>
    </b-row>

    <!-- A pop-up for adding an new item to a list -->
    <b-modal id="popup" v-model="show" title="Save to Favorites">
      <b-form-select id="selector" v-model="selectedList">
        <option disabled value="">Select a list</option>
        <option
          v-for="list in lists"
          :key="list._listId"
          :value="list._listId"
        >
          {{ list.listName }}
        </option>
      </b-form-select>

      <template #footer>
        <b-button id="save" @click="save">Save</b-button>
      </template>
    </b-modal>
  </b-container>
</template>

<script>
import FavoriteService from '@/services/FavoriteService'

export default {
  name: 'save_to_favorites',

  props: {
    contentType: { type: String, required: true },
    contentId: { type: Number, required: true }
  },

  data() {
    return {
      show: false, // Controls modal visibility
      lists: [],
      selectedList: ''
    }
  },

  methods: {
    async open() {
      try {
        const response = await FavoriteService.getLists()
        this.lists = response.data.lists
        this.selectedList = ''
        this.show = true
      } catch (err) {
        alert(err.response.data.error)
      }
    },

    // Save content to selected list
    async save() {
      if (!this.selectedList) {
        alert('Please select a list')
        return
      }

      try {
        await FavoriteService.addItem(
          this.selectedList,
          this.contentType,
          this.contentId
        )

        // Emit signal for successful save
        this.$emit('saved')
        this.show = false
      } catch (err) {
        alert(err.response.data.error)
      }
    }
  }
}
</script>

<style>
#save{
  color: var(--text);
  background-color: var(--primary);
  border-color: var(--primary);
  transition: 0.5s;
}

#save:hover{
  color: var(--text-reversed);
  background-color: var(--accent);
  border-color: var(--accent);
  transform: scale(1.1);
}

#selector{
  color: var(--text) !important;
  background-color: var(--primary);
}

#popup > .modal-dialog > .modal-content{
  color: var(--text);
  background-color: var(--secondary);
}
</style>
