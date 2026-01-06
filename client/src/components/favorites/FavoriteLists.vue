<template>
  <div>
    <b-button size="md" class="mb-2" @click="openCreate">
      + New List
    </b-button>

    <!-- A pop-up for creating a new list -->
    <b-modal v-model="showCreate" title="Create Favorite List">
      <b-form-input v-model="newListName" placeholder="List name"/>

      <template #footer>
        <b-button size="sm" variant="success" @click="createList">
          Create
        </b-button>
      </template>
    </b-modal>

    <!-- Displaying all favorite lists using accordion, https://getbootstrap.com/docs/5.0/components/accordion/ -->
    <b-accordion>
      <b-accordion-item
        v-for="list in lists"
        :key="list._listId"
      >
        <template #title>
          <div class="d-flex align-items-center gap-2">
            <!-- Edit List ID inline -->
            <div v-if="editingListId === list._listId" class="d-flex gap-2">
              <b-form-input size="sm" v-model="editName"/>

              <b-button size="sm" variant="success" @click.stop="confirmRename(list)">
                Save
              </b-button>

              <b-button size="sm" variant="secondary" @click.stop="cancelRename">
                Cancel
              </b-button>
            </div>

            <div v-else class="fw-bold" role="button" @click.stop="startRename(list)">
              {{ list.listName }}
            </div>
          </div>
        </template>

        <!-- Items inside a certain favorite list -->
        <b-list-group class="mt-2">
          <template v-if="list.items && list.items.length">
            <b-list-group-item
              v-for="item in list.items"
              :key="item.contentType + '-' + item.contentID"
              class="d-flex justify-content-between"
            >
              <span>{{ item.contentTitle}}</span>

              <b-button size="sm" variant="danger" @click="removeItem(list, item)">
                Delete Item
              </b-button>
            </b-list-group-item>
          </template>

          <!-- Displayed when the list is empty (i.e list.items.length is 0) -->
          <b-list-group-item v-else class="text-muted">
            This list is empty
          </b-list-group-item>
        </b-list-group>

        <!-- Delete entire favorite list -->
        <b-button
          size="sm"
          variant="danger"
          class="mt-2"
          @click="deleteList(list)"
        >
          Delete List
        </b-button>
      </b-accordion-item>
    </b-accordion>

    <b-button
      class="my-3"
      variant="danger"
      v-show="is_admin"
      @click="deleteFavorites"
    >
      Delete all favorites
    </b-button>
  </div>
</template>

<script>
import FavoriteService from '@/services/FavoriteService'
import { Api } from '@/Api.js'

export default {
  name: 'favorite_lists',
  data() {
    return {
      is_admin: false,
      auth_message: '', // To check if the user is an admin
      delete_message: '', // To check if the deletion of all favorites succeeds

      lists: [],
      showCreate: false, // Controls the visibility of the "Create List" modal
      newListName: '',
      editingListId: null, // Stores the ID of the list currently being renamed
      editName: '' // Temporary variable used during rename
    }
  },

  methods: {
    // To check if the user is logged in
    async checkUser() {
      try {
        const res = await Api.get('/users/auth')
        this.is_admin = res.data.role
      } catch (error) {
        this.auth_message = error.response.data.error
      }

      if (this.auth_message) {
        alert(this.auth_message)
      }
      this.auth_message = ''
    },

    // Opens the "Create List" modal
    openCreate() {
      this.showCreate = true
    },

    async loadLists() {
      try {
        const response = await FavoriteService.getLists()
        this.lists = response.data.lists
      } catch (err) {
        // Take the response error message from the backend and put it in an alert
        alert(err.response.data.error)
      }
    },

    async createList() {
      try {
        await FavoriteService.createList(this.newListName)
        this.newListName = ''
        this.showCreate = false
        await this.loadLists()
      } catch (err) {
        alert(err.response.data.error)
      }
    },

    // Enter inline rename mode, save the temporary data
    startRename(list) {
      this.editingListId = list._listId
      this.editName = list.listName
    },

    // Leave rename mode without saving anything
    cancelRename() {
      this.editingListId = null
      this.editName = ''
    },

    // Confirm rename and send to backend
    async confirmRename(list) {
      try {
        await FavoriteService.renameList(list._listId, this.editName)
        list.listName = this.editName
        this.cancelRename()
      } catch (err) {
        alert(err.response.data.error)
      }
    },

    // Delete entire list
    async deleteList(list) {
      // Ask the user to double confirm the deletion through a "confirm" pop-up
      const confirmed = confirm('Delete this list?')
      if (!confirmed) {
        return
      }

      try {
        await FavoriteService.deleteList(list._listId)
        await this.loadLists()
      } catch (err) {
        alert(err.response.data.error)
      }
    },

    // Remove a single item from a list
    async removeItem(list, item) {
      const confirmed = confirm('Delete this item?')
      if (!confirmed) {
        return
      }

      try {
        await FavoriteService.removeItem(
          list._listId,
          item.contentType,
          item.contentID
        )
        // No need to refresh all lists after deleting an item, just re-fetch the items of a certain list
        const response = await FavoriteService.getItems(list._listId)
        list.items = response.data.items
      } catch (err) {
        alert(err.response.data.error)
      }
    },

    // To delete all favorites
    async deleteFavorites() {
      const confirmed = confirm('Delete all favorites?')
      if (!confirmed) {
        return
      }
      
      try {
        await FavoriteService.deleteFavorites()
        await this.loadLists()
      } catch (error) {
        this.delete_message = error.response.data.error
      }

      if (this.delete_message) {
        alert(this.delete_message)
      }
    }
  },

  beforeMount() {
    this.checkUser()
    this.loadLists()
  }
}
</script>
