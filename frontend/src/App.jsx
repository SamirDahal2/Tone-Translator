import { useState } from 'react'

const TONES = [
  { value: 'formal', label: '📄 Formal' },
  { value: 'casual', label: '💬 Casual' },
  { value: 'pirate', label: '🏴‍☠️ Pirate' },
  { value: 'shakespeare', label: '🎭 Shakespeare' }
]

function App() {
  const [inputText, setInputText] = useState('')
  const [selectedTone, setSelectedTone] = useState('formal')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to translate.')
      return
    }

    setIsLoading(true)
    setError('')
    setOutput('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          tone: selectedTone
        })
      })

      if (!response.ok) {
        const errData = await response.json()
        throw new Error(errData.detail || 'Translation failed')
      }

      const data = await response.json()
      setOutput(data.result)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{
      maxWidth: '1000px',
      width: '100%',
      backgroundColor: 'white',
      borderRadius: '2rem',
      boxShadow: '0 20px 35px -10px rgba(0,0,0,0.15)',
      overflow: 'hidden',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎭 Tone Translator</h1>
      <p style={{ color: '#4b5563', marginBottom: '2rem' }}>
        Rewrite any text in a different tone – powered by Google Gemini.
      </p>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>
          📝 Your text
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste something... e.g., 'Hello, can you help me with my homework?'"
          rows={4}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: '1rem',
            border: '1px solid #d1d5db',
            fontSize: '1rem',
            fontFamily: 'inherit',
            resize: 'vertical'
          }}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>
          🎭 Choose tone
        </label>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {TONES.map(tone => (
            <button
              key={tone.value}
              onClick={() => setSelectedTone(tone.value)}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: '2rem',
                border: selectedTone === tone.value ? '2px solid #3b82f6' : '1px solid #d1d5db',
                backgroundColor: selectedTone === tone.value ? '#eff6ff' : 'white',
                cursor: 'pointer',
                fontWeight: selectedTone === tone.value ? 600 : 400,
                transition: 'all 0.2s'
              }}
            >
              {tone.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleTranslate}
        disabled={isLoading}
        style={{
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '2rem',
          fontSize: '1rem',
          fontWeight: 600,
          cursor: isLoading ? 'not-allowed' : 'pointer',
          opacity: isLoading ? 0.6 : 1,
          marginBottom: '2rem'
        }}
      >
        {isLoading ? '✨ Translating...' : 'Translate →'}
      </button>

      {error && (
        <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '1rem', marginBottom: '1rem' }}>
          ⚠️ {error}
        </div>
      )}

      {output && (
        <div style={{ marginTop: '1rem' }}>
          <label style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>
            ✨ Translated text
          </label>
          <div style={{
            backgroundColor: '#f9fafb',
            padding: '1rem',
            borderRadius: '1rem',
            border: '1px solid #e5e7eb',
            whiteSpace: 'pre-wrap',
            lineHeight: 1.5
          }}>
            {output}
          </div>
        </div>
      )}
    </div>
  )
}

export default App