import neo4j from 'neo4j-driver';

const uri = process.env.NEO4J_URI ?? 'bolt://localhost:7687';
const user = process.env.NEO4J_USERNAME ?? 'neo4j';
const password = process.env.NEO4J_PASSWORD ?? 'dev-password';

const driver = neo4j.driver(uri, neo4j.auth.basic(user, password));

async function main() {
  const session = driver.session();

  try {
    const result = await session.run('RETURN 1 AS ok');
    const okValue = result.records[0]?.get('ok');

    // Neo4j returns its own Integer type; convert to a native JS number
    const ok = neo4j.isInt(okValue) ? okValue.toNumber() : okValue;

    if (ok === 1) {
      console.log('✅ Connected to Neo4j over Bolt and query returned 1');
      process.exitCode = 0;
    } else {
      console.error('⚠️ Connected to Neo4j but got unexpected result:', okValue);
      process.exitCode = 1;
    }
  } catch (error) {
    console.error('❌ Failed to connect to Neo4j or run test query:', error);
    process.exitCode = 1;
  } finally {
    await session.close();
    await driver.close();
  }
}

main().catch((error) => {
  console.error('❌ Unexpected error in Neo4j check script:', error);
  process.exitCode = 1;
});
