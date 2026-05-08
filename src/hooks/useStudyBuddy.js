import { useState } from 'react';
import { buildPrompt } from '../lib/prompt';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

// Free models available on OpenRouter (no credit card needed)
// Use openrouter.ai/models and filter "free" to see the latest list
export const FREE_MODELS = [
  { id: 'openrouter/free', name: 'Auto (Best Free)', provider: 'OpenRouter' },
  { id: 'google/gemma-4-31b-it:free', name: 'Gemma 4 31B', provider: 'Google' },
  { id: 'nvidia/nemotron-3-super:free', name: 'Nemotron 3 Super', provider: 'NVIDIA' },
  { id: 'nvidia/nemotron-nano-9b-v2:free', name: 'Nemotron Nano 9B', provider: 'NVIDIA' },
  { id: 'openai/gpt-oss-120b:free', name: 'GPT OSS 120B', provider: 'OpenAI' },
];

export function useStudyBuddy() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [model, setModel] = useState(FREE_MODELS[0].id);

  const analyze = async (topic, classLevel, subject) => {
    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

    if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
      setError('API key not configured. Please add VITE_OPENROUTER_API_KEY to your .env.local file.');
      return;
    }

    if (!topic.trim()) {
      setError('Please enter a topic or question.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const prompt = buildPrompt(topic.trim(), classLevel, subject);

      const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'AI Study Buddy',
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content: 'You are a helpful tutor. Always respond with valid JSON only. No markdown, no extra text.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 2048,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const errMsg = errData?.error?.message || `API error: ${response.status}`;
        
        if (response.status === 401) {
          throw new Error('Invalid API key. Please check your VITE_OPENROUTER_API_KEY in .env.local');
        }
        if (response.status === 429) {
          throw new Error('Rate limit reached. Please wait a moment and try again.');
        }
        throw new Error(errMsg);
      }

      const data = await response.json();
      const rawText = data?.choices?.[0]?.message?.content;

      if (!rawText) throw new Error('No response from AI. Please try again.');

      // Strip markdown code fences if present
      const cleaned = rawText
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .replace(/^\s*[\r\n]+/, '')
        .trim();

      // Try to extract JSON if there's surrounding text
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('AI returned an unexpected format. Please try again.');
      }

      const parsed = JSON.parse(jsonMatch[0]);

      // Validate structure
      if (!parsed.difficulty || !parsed.summary || !parsed.keyPoints || !parsed.quiz) {
        throw new Error('Incomplete response from AI. Please try again.');
      }

      // Ensure arrays
      if (!Array.isArray(parsed.keyPoints)) parsed.keyPoints = [parsed.summary];
      if (!Array.isArray(parsed.quiz)) parsed.quiz = [];

      setResult(parsed);
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError('AI returned an unexpected format. Please try again or switch to a different model.');
      } else {
        setError(err.message || 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setLoading(false);
  };

  return { result, loading, error, analyze, reset, model, setModel };
}
