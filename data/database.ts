import Dexie from 'dexie';

export const database = new Dexie('emallier');

database.version(1).stores({
	providers: '++id, name, age', // Primary key and indexed props
});
