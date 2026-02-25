// IndexedDB wrapper for async storage
const DB_NAME = 'FutureTrackDB'
const DB_VERSION = 1

const STORES = {
  USERS: 'users',
  PROFILES: 'profiles',
  ATTENDANCE: 'attendance',
  RECOMMENDATIONS: 'recommendations'
}

let db = null

const initDB = () => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db)
      return
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      db = request.result
      resolve(db)
    }

    request.onupgradeneeded = (event) => {
      const database = event.target.result

      // Create object stores
      if (!database.objectStoreNames.contains(STORES.USERS)) {
        const userStore = database.createObjectStore(STORES.USERS, { keyPath: 'id', autoIncrement: true })
        userStore.createIndex('email', 'email', { unique: true })
      }

      if (!database.objectStoreNames.contains(STORES.PROFILES)) {
        database.createObjectStore(STORES.PROFILES, { keyPath: 'userId' })
      }

      if (!database.objectStoreNames.contains(STORES.ATTENDANCE)) {
        database.createObjectStore(STORES.ATTENDANCE, { keyPath: 'id', autoIncrement: true })
      }

      if (!database.objectStoreNames.contains(STORES.RECOMMENDATIONS)) {
        database.createObjectStore(STORES.RECOMMENDATIONS, { keyPath: 'userId' })
      }
    }
  })
}

// Generic CRUD operations
export const asyncStorage = {
  async add(storeName, data) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.add(data)

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  },

  async get(storeName, key) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.get(key)

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  },

  async getAll(storeName) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  },

  async update(storeName, data) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.put(data)

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  },

  async delete(storeName, key) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.delete(key)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  },

  async getByIndex(storeName, indexName, value) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const index = store.index(indexName)
      const request = index.get(value)

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }
}

export { STORES }
