// runs a SQL problem's schema and data in memory to draw the input tables and re-check the stored result
const FORBIDDEN = /\b(attach|detach|pragma|load_extension|vacuum)\b/i;
const norm = (v) => (typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v);

export async function sqlTables(row) {
  const scripts = [row.schema, row.data, row.query].filter((s) => typeof s === 'string');
  if (scripts.length < 3 || scripts.some((s) => FORBIDDEN.test(s))) return null;
  let db;
  try {
    const [{ default: init }, { default: wasmUrl }] = await Promise.all([import('sql.js'), import('sql.js/dist/sql-wasm.wasm?url')]);
    const SQL = await init({ locateFile: () => wasmUrl });
    db = new SQL.Database();
    db.exec(row.schema);
    db.exec(row.data);
    // one statement -> column names and row arrays
    const run = (sql) => {
      const st = db.prepare(sql);
      try {
        const columns = st.getColumnNames();
        const rows = [];
        while (st.step()) rows.push(st.get());
        return { columns, rows };
      } finally {
        st.free();
      }
    };
    const names = run("select name from sqlite_master where type = 'table' and name not like 'sqlite_%' order by name").rows;
    const tables = names.map(([name]) => {
      const q = `"${name.replace(/"/g, '""')}"`;
      const { columns, rows } = run(`select * from ${q} limit 12`);
      return { name, columns, rows, total: run(`select count(*) from ${q}`).rows[0][0] };
    });
    let reproduced = false;
    try {
      const { columns, rows } = run(row.query);
      const got = rows.map((r) => r.map(norm));
      const want = (row.expected?.rows || []).map((r) => r.map(norm));
      const same = JSON.stringify(columns) === JSON.stringify(row.expected?.columns);
      const sort = (a) => a.map((r) => JSON.stringify(r)).sort();
      reproduced = same && (JSON.stringify(got) === JSON.stringify(want) || JSON.stringify(sort(got)) === JSON.stringify(sort(want)));
    } catch {
      reproduced = false;
    }
    return { tables, reproduced };
  } catch {
    return null;
  } finally {
    try {
      db?.close();
    } catch {}
  }
}
