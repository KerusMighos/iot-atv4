import { Kysely, sql } from 'kysely';

export async function up(db: Kysely<any>): Promise<void> {
    // Criar tabela leituras
    await db.schema
        .createTable('leituras')
        .addColumn('id', 'integer', (col) =>
            col.primaryKey().autoIncrement()
        )
        .addColumn('siteName', 'text', (col) =>
            col.notNull()
        )
        .addColumn('longitude', 'real', (col) =>
            col.notNull()
        )
        .addColumn('latitude', 'real', (col) =>
            col.notNull()
        )
        .addColumn('sensorName', 'text', (col) =>
            col.notNull()
        )
        .addColumn('unidade', 'text', (col) =>
            col.notNull()
        )
        .addColumn('valor', 'real', (col) =>
            col.notNull()
        )
        .addColumn('timestamp', 'text', (col) =>
            col.notNull()
        )
        .execute();

    // Criar índices para melhorar performance das consultas
    await db.schema
        .createIndex('idx_leituras_siteName')
        .on('leituras')
        .column('siteName')
        .execute();

    await db.schema
        .createIndex('idx_leituras_sensorName')
        .on('leituras')
        .column('sensorName')
        .execute();

    await db.schema
        .createIndex('idx_leituras_timestamp')
        .on('leituras')
        .column('timestamp')
        .execute();

    // Índice composto para consultas por site e sensor
    await db.schema
        .createIndex('idx_leituras_site_sensor')
        .on('leituras')
        .columns(['siteName', 'sensorName'])
        .execute();

    // Índice para consultas por coordenadas
    await db.schema
        .createIndex('idx_leituras_coordenadas')
        .on('leituras')
        .columns(['latitude', 'longitude'])
        .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
    // Remover índices primeiro
    await db.schema.dropIndex('idx_leituras_coordenadas').ifExists().execute();
    await db.schema.dropIndex('idx_leituras_site_sensor').ifExists().execute();
    await db.schema.dropIndex('idx_leituras_timestamp').ifExists().execute();
    await db.schema.dropIndex('idx_leituras_sensorName').ifExists().execute();
    await db.schema.dropIndex('idx_leituras_siteName').ifExists().execute();

    // Remover tabela
    await db.schema.dropTable('leituras').ifExists().execute();
}
