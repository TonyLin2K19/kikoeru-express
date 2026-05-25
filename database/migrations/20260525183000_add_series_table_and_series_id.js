exports.up = async knex => {
  await knex.schema.createTable('t_series', table => {
    table.increments()
    table.string('name').notNullable()
  })

  await knex.schema.table('t_work', table => {
    table.integer('series_id')

    table
      .foreign('series_id')
      .references('id')
      .inTable('t_series')

    table.index(['series_id'], 't_work_series_index')
  })
}

exports.down = async knex => {
  await knex.schema.table('t_work', table => {
    table.dropForeign('series_id')
    table.dropIndex(['series_id'], 't_work_series_index')
    table.dropColumn('series_id')
  })

  await knex.schema.dropTableIfExists('t_series')
}