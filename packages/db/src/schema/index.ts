// Tables arrive with their tickets (HF-44 exercises, HF-31 accounts, ...).
// Conventions: plural snake_case names, `uuid().primaryKey().default(sql`uuidv7()`)`, timestamptz.
// drizzle-kit loads this file without the @/ hook, so schema files use relative imports.
export {};
