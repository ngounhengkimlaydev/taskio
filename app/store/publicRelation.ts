// stores/publicRelation.ts
import { defineStore } from 'pinia'
import { publicRelationAPI } from '~/constants/api'
import type { PRCard } from '~/constants/newsType'
// interface PRCard {
//   id: number
//   image: string
//   title: string
//   desc: string
//   created_at: string
// }

export const usePublicRelationStore = defineStore('publicRelation', {
  state: () => ({
    items: [] as PRCard[],
    loaded: false
  }),

  actions: {
    setItems(prCards: PRCard[]) {
      this.items = prCards
      this.loaded = true
    },
    getById(id: number) {
      return this.items.find(i => i.id === id)
    },
  }
})
