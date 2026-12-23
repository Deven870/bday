import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicRoot = resolve(projectRoot, 'public')
const failures = []

function checkPublicAsset(publicPath, description) {
  if (!publicPath.startsWith('/')) {
    failures.push(`${description}: expected a root-relative public path, got "${publicPath}"`)
    return
  }

  const assetPath = resolve(publicRoot, `.${publicPath.replaceAll('/', sep)}`)
  if (!assetPath.startsWith(publicRoot + sep) || !existsSync(assetPath)) {
    failures.push(`${description}: missing public asset "${publicPath}"`)
  }
}

function readProjectFile(relativePath) {
  return readFileSync(resolve(projectRoot, relativePath), 'utf8')
}

const gallerySource = readProjectFile('src/data/gallery.ts')
const galleryArray = gallerySource.match(/const galleryFiles = \[([\s\S]*?)\n\]/)?.[1]
if (!galleryArray) {
  failures.push('Gallery manifest could not be read.')
} else {
  const galleryFiles = [...galleryArray.matchAll(/'([^']+)'/g)].map((match) => match[1])
  const actualGalleryFiles = readdirSync(resolve(publicRoot, 'gallery')).filter((file) =>
    /\.(jpe?g|png|webp)$/i.test(file),
  )

  for (const file of galleryFiles) {
    checkPublicAsset(`/gallery/${file}`, 'Gallery manifest')
  }
  if (galleryFiles.length !== actualGalleryFiles.length) {
    failures.push(
      `Gallery manifest has ${galleryFiles.length} entries, but public/gallery has ${actualGalleryFiles.length} supported images.`,
    )
  }
}

const appSource = readProjectFile('src/App.tsx')
const effectsBase = appSource.match(/const effects = '([^']+)'/)?.[1]
if (!effectsBase) {
  failures.push('Decorative effect base path is missing from src/App.tsx.')
} else {
  const effectFiles = [...appSource.matchAll(/\$\{effects\}\/([^'`$]+)/g)].map((match) => match[1])
  for (const file of new Set(effectFiles)) {
    checkPublicAsset(`${effectsBase}/${file}`, 'Decorative effect')
  }
}

const characterSource = readProjectFile('src/data/characterAssets.ts')
for (const [, publicPath] of characterSource.matchAll(/src:\s*'([^']+)'/g)) {
  checkPublicAsset(publicPath, 'Configured character artwork')
}
const characterImports = [...characterSource.matchAll(/from '(\.\/anime\/[^']+)'/g)]
const sourceAssetRoot = resolve(projectRoot, 'src/data')
for (const [, relativePath] of characterImports) {
  const assetPath = resolve(sourceAssetRoot, relativePath)
  if (!assetPath.startsWith(sourceAssetRoot + sep) || !existsSync(assetPath)) {
    failures.push(`Configured character source file is missing: "${relativePath}"`)
  }
}

const configSource = readProjectFile('src/data/birthdayConfig.ts')
for (const [, encodedPath] of configSource.matchAll(/src:\s*encodeURI\('([^']+)'\)/g)) {
  checkPublicAsset(decodeURI(encodedPath), 'Configured audio')
}

const htmlSource = readProjectFile('index.html')
const faviconPath = htmlSource.match(/<link rel="icon"[^>]+href="([^"]+)"/)?.[1]
if (faviconPath) checkPublicAsset(faviconPath, 'Favicon')
else failures.push('Favicon link was not found in index.html.')

if (failures.length > 0) {
  console.error('Asset validation failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exitCode = 1
} else {
  console.log('Asset references are valid: gallery, decorative effects, configured character art, audio, and favicon.')
}
