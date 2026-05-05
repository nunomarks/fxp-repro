import { XMLParser } from 'fast-xml-parser';

const xml = `<root>
  <a>It&#39;s a test</a>
  <b>&#169; 2025 Acme Corp</b>
  <c>Hello &#8212; World</c>
  <d>Price: &#36;9.99</d>
</root>`;

console.log('fast-xml-parser numeric entity regression');
console.log('=========================================');
console.log();
console.log('Input XML:');
console.log(xml);
console.log();

// Default options in v5.7.0 (htmlEntities defaults to false)
const defaultParser = new XMLParser();
const defaultResult = defaultParser.parse(xml);

console.log('--- htmlEntities: false (default) ---');
console.log(`  &#39;  (apostrophe) => "${defaultResult.root.a}"  (expected: "It's a test")`);
console.log(`  &#169; (copyright)  => "${defaultResult.root.b}"  (expected: "© 2025 Acme Corp")`);
console.log(`  &#8212; (em dash)   => "${defaultResult.root.c}"  (expected: "Hello — World")`);
console.log(`  &#36;  (dollar)     => "${defaultResult.root.d}"  (expected: "Price: $9.99")`);
console.log();

// With htmlEntities: true
const htmlParser = new XMLParser({ htmlEntities: true });
const htmlResult = htmlParser.parse(xml);

console.log('--- htmlEntities: true ---');
console.log(`  &#39;  (apostrophe) => "${htmlResult.root.a}"  (expected: "It's a test")`);
console.log(`  &#169; (copyright)  => "${htmlResult.root.b}"  (expected: "© 2025 Acme Corp")`);
console.log(`  &#8212; (em dash)   => "${htmlResult.root.c}"  (expected: "Hello — World")`);
console.log(`  &#36;  (dollar)     => "${htmlResult.root.d}"  (expected: "Price: $9.99")`);
console.log();

// Summary
const cases = [
  { name: '&#39;', field: 'a', expected: "It's a test" },
  { name: '&#169;', field: 'b', expected: '© 2025 Acme Corp' },
  { name: '&#8212;', field: 'c', expected: 'Hello — World' },
  { name: '&#36;', field: 'd', expected: 'Price: $9.99' },
];

console.log('Summary:');
for (const { name, field, expected } of cases) {
  const defaultPass = defaultResult.root[field] === expected;
  const htmlPass = htmlResult.root[field] === expected;
  console.log(`  ${name.padEnd(8)} default=${defaultPass ? 'PASS' : 'FAIL'}  htmlEntities=true: ${htmlPass ? 'PASS' : 'FAIL'}`);
}
