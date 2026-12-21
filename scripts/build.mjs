import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'
import { compile } from 'tailwindcss'
import { Scanner } from '@tailwindcss/oxide'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const distDir = path.join(root, 'dist')
const assetsDir = path.join(distDir, 'assets')

export async function buildCSS() {
  const inputPath = path.join(root, 'src', 'index.css')
  const rawCss = fs.readFileSync(inputPath, 'utf8')
  const twCssPath = path.join(root, 'node_modules', 'tailwindcss', 'index.css')

  const compiler = await compile(rawCss, {
    base: path.dirname(inputPath),
    loadStylesheet: async (id, base) => {
      if (id === 'tailwindcss') {
        return {
          path: twCssPath,
          base: path.dirname(twCssPath),
          content: fs.readFileSync(twCssPath, 'utf8'),
        }
      }
      const resolved = path.resolve(base, id)
      return {
        path: resolved,
        base: path.dirname(resolved),
        content: fs.readFileSync(resolved, 'utf8'),
      }
    },
  })

  const scanner = new Scanner({
    sources: [
      { base: path.join(root, 'src'), pattern: '**/*.{js,jsx,ts,tsx}', negated: false },
      { base: root, pattern: 'index.html', negated: false },
    ],
  })

  const candidates = scanner.scan()
  const css = compiler.build(candidates)

  fs.mkdirSync(assetsDir, { recursive: true })
  fs.writeFileSync(path.join(assetsDir, 'app.css'), css, 'utf8')
  return css
}

export async function buildAll() {
  fs.rmSync(distDir, { recursive: true, force: true })
  fs.mkdirSync(assetsDir, { recursive: true })

  await buildCSS()

  await esbuild.build({
    entryPoints: [path.join(root, 'src', 'main.jsx')],
    bundle: true,
    minify: true,
    sourcemap: false,
    format: 'esm',
    target: ['es2020'],
    jsx: 'automatic',
    outfile: path.join(assetsDir, 'app.js'),
    plugins: [
      {
        name: 'ignore-css',
        setup(build) {
          build.onLoad({ filter: /\.css$/ }, () => ({ contents: '', loader: 'js' }))
        },
      },
    ],
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    loader: {
      '.svg': 'dataurl',
      '.png': 'dataurl',
      '.jpg': 'dataurl',
      '.webp': 'dataurl',
    },
  })

  let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  html = html
    .replace(
      '</head>',
      '    <link rel="stylesheet" href="./assets/app.css" />\n  </head>',
    )
    .replace(
      '<script type="module" src="/src/main.jsx"></script>',
      '<script type="module" src="./assets/app.js"></script>',
    )
  fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8')

  const jsSize = (fs.statSync(path.join(assetsDir, 'app.js')).size / 1024).toFixed(1)
  const cssSize = (fs.statSync(path.join(assetsDir, 'app.css')).size / 1024).toFixed(1)
  console.log(`Built dist/ cleanly  (app.js: ${jsSize} KB, app.css: ${cssSize} KB)`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  buildAll().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
