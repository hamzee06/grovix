import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import ts from 'typescript'

async function loadTypeScript(relativePath) {
  const source = await readFile(new URL(relativePath, import.meta.url), 'utf8')
  const { outputText, diagnostics = [] } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
    reportDiagnostics: true,
  })
  assert.equal(diagnostics.length, 0)
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
}

const validation = await loadTypeScript('../src/utils/validation.ts')
const routePath = await loadTypeScript('../src/lib/routePath.ts')
const serviceDetails = await loadTypeScript('../src/data/serviceDetails.ts')

test('sanitizes and validates a complete inquiry', () => {
  const inquiry = {
    fullName: '  Ada\t Lovelace ',
    email: ' ADA@EXAMPLE.COM ',
    companyName: 'Analytical Engines',
    websiteUrl: 'example.com',
    selectedServices: 'Website Development',
    estimatedBudget: '1,000 – 3,000',
    projectDescription: 'We need a responsive company website.',
  }

  assert.deepEqual(validation.validateInquiry(inquiry), {})
  assert.equal(validation.sanitizeInquiry(inquiry).email, 'ada@example.com')
  assert.equal(validation.sanitizeInquiry(inquiry).websiteUrl, 'https://example.com')
})

test('rejects invalid email, website URL, and short project description', () => {
  const errors = validation.validateInquiry({
    fullName: 'A',
    email: 'not-an-email',
    companyName: '',
    websiteUrl: 'javascript:alert(1)',
    selectedServices: '',
    estimatedBudget: '',
    projectDescription: 'Too short',
  })

  assert.deepEqual(Object.keys(errors).sort(), [
    'companyName',
    'email',
    'estimatedBudget',
    'fullName',
    'projectDescription',
    'selectedServices',
    'websiteUrl',
  ])
})

test('caps and cleans user-provided text', () => {
  assert.equal(validation.clean('  A\u0000  B  ', 3), 'A B')
})

test('matches only a single service slug route segment', () => {
  assert.equal(routePath.serviceSlugFromPath('/services/seo'), 'seo')
  assert.equal(routePath.serviceSlugFromPath('/services/seo/'), undefined)
  assert.equal(routePath.serviceSlugFromPath('/services/seo/extra'), undefined)
  assert.equal(routePath.serviceSlugFromPath('/about'), undefined)
})

test('resolves known service slugs and rejects unknown services', () => {
  assert.equal(serviceDetails.serviceBySlug('seo')?.slug, 'seo')
  assert.equal(serviceDetails.serviceBySlug('not-a-service'), undefined)
})
