import Dexie, { type EntityTable } from 'dexie'
import type { AnyList } from '@/types'
import { DB_NAME } from '@/constants'

const db = new Dexie(DB_NAME) as Dexie & {
  lists: EntityTable<AnyList, 'id'>
}

db.version(1).stores({
  lists: '++id, name, emoji, type, createdAt, pinned, archived',
})

export const saveLists = async (lists: AnyList[]): Promise<void> => {
  await db.lists.bulkPut(lists)

  // Remove lists that no longer exist
  const currentIds = lists.map((l) => l.id)
  const existingIds = await db.lists.toCollection().primaryKeys()
  const idsToDelete = existingIds.filter((id) => !currentIds.includes(id))
  if (idsToDelete.length > 0) {
    await db.lists.bulkDelete(idsToDelete)
  }
}

export const loadLists = async (): Promise<AnyList[]> => {
  return await db.lists.toArray()
}

export const saveList = async (list: AnyList): Promise<void> => {
  await db.lists.put(list)
}

export const deleteListById = async (id: number): Promise<void> => {
  await db.lists.delete(id)
}

export default db
