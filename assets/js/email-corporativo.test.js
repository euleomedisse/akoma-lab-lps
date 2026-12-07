/* Rode com: node assets/js/email-corporativo.test.js */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname);
const sandbox = { window: {}, console, URL, URLSearchParams };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'dominios-descartaveis.js'), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'email-corporativo.js'), 'utf8'), sandbox);

const motivo = sandbox.AkomaEmail.motivo;
const casos = [
  ['contato@acme.com.br', ''],
  ['Maria@Empresa.com.br', ''],
  ['time@akoma.com', ''],
  ['maria@gmail.com', 'livre'],
  ['maria@GMAIL.com', 'livre'],
  ['Maria@GMAIL.COM', 'livre'],
  ['a@googlemail.com', 'livre'],
  ['a@hotmail.com.br', 'livre'],
  ['a@Hotmail.COM.BR', 'livre'],
  ['a@sub.hotmail.com.br', 'livre'],
  ['a@mail.gmail.com', 'livre'],
  ['a@outlook.com', 'livre'],
  ['a@yahoo.com.br', 'livre'],
  ['a@icloud.com', 'livre'],
  ['a@bol.com.br', 'livre'],
  ['a@uol.com.br', 'livre'],
  ['a@terra.com.br', 'livre'],
  ['a@mailinator.com', 'temporario'],
  ['a@MAILINATOR.COM', 'temporario'],
  ['a@foo.mailinator.com', 'temporario'],
  ['a@10minutemail.com', 'temporario'],
  ['a@spam.10minutemail.com', 'temporario'],
  ['a@guerrillamail.com', 'temporario'],
  ['sem-arroba', 'invalido'],
  ['a@', 'invalido'],
  ['@gmail.com', 'invalido'],
  ['a@notgmail.com', '']
];

let falhas = 0;
casos.forEach(function (par) {
  const got = motivo(par[0]);
  if (got !== par[1]) {
    falhas++;
    console.error('FALHOU', par[0], 'esperado', JSON.stringify(par[1]), 'veio', JSON.stringify(got));
  }
});
assert.strictEqual(falhas, 0);
assert.ok(sandbox.AkomaEmail.mensagem.indexOf('empresa') > 0);
assert.ok(!/[—–]/.test(sandbox.AkomaEmail.mensagem));
console.log('ok', casos.length, 'casos');
