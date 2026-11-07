import { createServer } from 'vite'
import process from 'process'

const args = process.argv.slice(2)

const vite = await createServer({
  server: { middlewareMode: true }
})

await (await vite.ssrLoadModule(`/src/${args[0]}.ts`)).default()

vite.close()
