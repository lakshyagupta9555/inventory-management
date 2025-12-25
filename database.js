 // IndexedDB Database Manager
class ProductDatabase {
    constructor() {
        this.dbName = 'ProductManagementDB';
        this.version = 1;
        this.db = null;
    }

    // Initialize database
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => {
                console.error('Database error:', request.error);
                reject(request.error);
            };
            
            request.onsuccess = () => {
                this.db = request.result;
                console.log('Database initialized successfully');
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                console.log('Upgrading database...');

                // Create products store
                if (!db.objectStoreNames.contains('products')) {
                    const productStore = db.createObjectStore('products', { keyPath: 'id', autoIncrement: true });
                    productStore.createIndex('name', 'name', { unique: false });
                    console.log('Products store created');
                }

                // Create settings store (for tax rate, etc.)
                if (!db.objectStoreNames.contains('settings')) {
                    db.createObjectStore('settings', { keyPath: 'key' });
                    console.log('Settings store created');
                }

                // Create orders store
                if (!db.objectStoreNames.contains('orders')) {
                    const orderStore = db.createObjectStore('orders', { keyPath: 'id', autoIncrement: true });
                    orderStore.createIndex('invoiceNumber', 'invoiceNumber', { unique: true });
                    orderStore.createIndex('date', 'date', { unique: false });
                    console.log('Orders store created');
                }
                
                console.log('Database upgrade completed');
            };
        });
    }

    // Products operations
    async getAllProducts() {
        if (!this.db) {
            throw new Error('Database not initialized. Call init() first.');
        }
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['products'], 'readonly');
            const store = transaction.objectStore('products');
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async addProduct(product) {
        if (!this.db) {
            throw new Error('Database not initialized. Call init() first.');
        }
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['products'], 'readwrite');
            const store = transaction.objectStore('products');
            const request = store.add(product);

            request.onsuccess = () => {
                console.log('Product added to database with ID:', request.result);
                resolve(request.result);
            };
            request.onerror = () => {
                console.error('Error adding product to database:', request.error);
                reject(request.error);
            };
        });
    }

    async updateProduct(id, product) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['products'], 'readwrite');
            const store = transaction.objectStore('products');
            product.id = id;
            const request = store.put(product);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async deleteProduct(id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['products'], 'readwrite');
            const store = transaction.objectStore('products');
            const request = store.delete(id);

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    // Settings operations
    async getSetting(key) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['settings'], 'readonly');
            const store = transaction.objectStore('settings');
            const request = store.get(key);

            request.onsuccess = () => resolve(request.result ? request.result.value : null);
            request.onerror = () => reject(request.error);
        });
    }

    async setSetting(key, value) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['settings'], 'readwrite');
            const store = transaction.objectStore('settings');
            const request = store.put({ key, value });

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    // Orders operations
    async addOrder(order) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['orders'], 'readwrite');
            const store = transaction.objectStore('orders');
            const request = store.add(order);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async getAllOrders() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['orders'], 'readonly');
            const store = transaction.objectStore('orders');
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Migration from localStorage
    async migrateFromLocalStorage() {
        try {
            // Migrate products
            const oldProducts = JSON.parse(localStorage.getItem('products') || '[]');
            if (oldProducts.length > 0) {
                for (const product of oldProducts) {
                    await this.addProduct(product);
                }
                console.log('Migrated ' + oldProducts.length + ' products from localStorage');
            }

            // Migrate tax rate
            const oldTaxRate = localStorage.getItem('taxRate');
            if (oldTaxRate) {
                await this.setSetting('taxRate', parseFloat(oldTaxRate));
                console.log('Migrated tax rate from localStorage');
            }

            // Clear old localStorage after successful migration
            localStorage.removeItem('products');
            localStorage.removeItem('taxRate');
        } catch (error) {
            console.error('Migration error:', error);
        }
    }
}

// Create global database instance
const db = new ProductDatabase();
