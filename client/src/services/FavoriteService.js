import { Api } from '@/Api'

export default {
  getLists() {
    return Api.get('/favorites')
  },

  createList(listName) {
    return Api.post('/favorites', { listName })
  },

  renameList(listId, listName) {
    return Api.patch(`/favorites/${listId}`, { listName })
  },

  deleteList(listId) {
    return Api.delete(`/favorites/${listId}`)
  },

  getItems(listId) {
    return Api.get(`/favorites/${listId}/items`)
  },

  addItem(listId, contentType, contentID) {
    return Api.post(`/favorites/${listId}/items`, { contentType, contentID })
  },

  removeItem(listId, contentType, contentID) {
    return Api.delete(`/favorites/${listId}/items/${contentType}/${contentID}`)
  },

  getAuth() {
    return Api.get('/auth')
  },

  deleteFavorites() {
    return Api.delete(`/favorites`)
  },
}
