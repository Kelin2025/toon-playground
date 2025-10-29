import { encode } from '@byjohann/toon'
import { encode as encodeTokens } from 'gpt-tokenizer'

const jsonInput = document.getElementById('jsonInput') as HTMLTextAreaElement
const toonOutput = document.getElementById('toonOutput') as HTMLTextAreaElement
const copyBtn = document.getElementById('copyBtn') as HTMLButtonElement
const delimiterSelect = document.getElementById('delimiter') as HTMLSelectElement
const lengthMarkerCheckbox = document.getElementById('lengthMarker') as HTMLInputElement
const jsonTokensEl = document.getElementById('jsonTokens') as HTMLSpanElement
const toonTokensEl = document.getElementById('toonTokens') as HTMLSpanElement
const compressionEl = document.getElementById('compression') as HTMLSpanElement

function updateStats(jsonText: string, toonText: string) {
  const jsonTokens = encodeTokens(jsonText).length
  const toonTokens = encodeTokens(toonText).length
  const compressionRate = ((jsonTokens - toonTokens) / jsonTokens * 100).toFixed(1)
  
  jsonTokensEl.textContent = jsonTokens.toString()
  toonTokensEl.textContent = toonTokens.toString()
  
  const saved = jsonTokens - toonTokens
  if (saved > 0) {
    compressionEl.textContent = `${compressionRate}% (-${saved} tokens)`
  } else if (saved < 0) {
    compressionEl.textContent = `${compressionRate}% (+${Math.abs(saved)} tokens)`
  } else {
    compressionEl.textContent = '0%'
  }
}

function convertToToon() {
  const jsonText = jsonInput.value.trim()
  
  if (!jsonText) {
    toonOutput.value = ''
    jsonTokensEl.textContent = '-'
    toonTokensEl.textContent = '-'
    compressionEl.textContent = '-'
    return
  }

  try {
    const data = JSON.parse(jsonText)
    const delimiter = delimiterSelect.value as ',' | '\t' | '|'
    const lengthMarker = lengthMarkerCheckbox.checked ? '#' as const : false
    
    const toon = encode(data, { 
      delimiter,
      lengthMarker 
    })
    
    toonOutput.value = toon
    toonOutput.classList.remove('error')
    
    updateStats(jsonText, toon)
  } catch (error) {
    toonOutput.value = `Error: ${error instanceof Error ? error.message : 'Invalid JSON'}`
    toonOutput.classList.add('error')
    jsonTokensEl.textContent = '-'
    toonTokensEl.textContent = '-'
    compressionEl.textContent = '-'
  }
}

jsonInput.addEventListener('input', convertToToon)
delimiterSelect.addEventListener('change', convertToToon)
lengthMarkerCheckbox.addEventListener('change', convertToToon)

copyBtn.addEventListener('click', async () => {
  if (!toonOutput.value || toonOutput.classList.contains('error')) return
  
  try {
    await navigator.clipboard.writeText(toonOutput.value)
    const originalText = copyBtn.textContent
    copyBtn.textContent = 'Copied!'
    setTimeout(() => {
      copyBtn.textContent = originalText
    }, 2000)
  } catch (error) {
    console.error('Failed to copy:', error)
  }
})

// Set example on load
jsonInput.value = JSON.stringify({
  users: [
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' }
  ]
}, null, 2)

convertToToon()
