import {copyFileSync, mkdirSync} from 'node:fs'
mkdirSync('dist', {recursive: true})
mkdirSync('dist/server', {recursive: true})
for(const file of ["index.html", "LICENSE", "dashboard.js", "dashboard.css", "store.js", "server/domain.mjs", "generador.html", "qrcode.js", "THIRD_PARTY_NOTICES.md"]) copyFileSync(file,'dist/'+file)
