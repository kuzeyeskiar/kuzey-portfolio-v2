---
description: AI/ML Integration - OpenAI, Hugging Face, LangChain ve AI-powered feature'lar ekleme
---

# AI/ML Integration

Web uygulamalarına AI/ML özellikleri entegre etme workflow'u.

## Adımlar

### 1. AI Feature Planlama
- Chat / Conversational AI
- Text generation / summarization
- Image generation / editing
- Semantic search
- Recommendation system
- Sentiment analysis
- Code generation
- Translation

### 2. OpenAI API Entegrasyonu
// turbo
```bash
npm install openai
```

```typescript
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Chat completion
async function chat(messages: { role: string; content: string }[]) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages,
    temperature: 0.7,
    max_tokens: 1000,
    stream: true,
  });
  return response;
}

// Streaming response
async function* streamChat(messages) {
  const stream = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages,
    stream: true,
  });
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) yield content;
  }
}

// Image generation
async function generateImage(prompt: string) {
  const response = await openai.images.generate({
    model: 'dall-e-3',
    prompt,
    size: '1024x1024',
    quality: 'standard',
    n: 1,
  });
  return response.data[0].url;
}

// Embeddings (semantic search)
async function getEmbedding(text: string) {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
  });
  return response.data[0].embedding;
}
```

### 3. Chat UI Component
```typescript
function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [...messages, userMsg] }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let assistantMsg = '';

    setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      assistantMsg += decoder.decode(value);
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1].content = assistantMsg;
        return updated;
      });
    }
    setIsLoading(false);
  };
}
```

### 4. RAG (Retrieval-Augmented Generation)
```typescript
// 1. Dökümanları vektörleştir
async function indexDocument(doc: string) {
  const chunks = splitIntoChunks(doc, 500);
  const embeddings = await Promise.all(
    chunks.map(chunk => getEmbedding(chunk))
  );
  // Vektör veritabanına kaydet (Pinecone, Supabase, pgvector)
  await vectorDB.upsert(chunks.map((chunk, i) => ({
    id: generateId(),
    values: embeddings[i],
    metadata: { text: chunk },
  })));
}

// 2. Soru sor → ilgili dökümanları bul → AI ile cevapla
async function askQuestion(question: string) {
  const queryEmbedding = await getEmbedding(question);
  const results = await vectorDB.query({
    vector: queryEmbedding,
    topK: 5,
  });
  
  const context = results.matches.map(m => m.metadata.text).join('\n\n');
  
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      { role: 'system', content: `Aşağıdaki bağlama göre soruyu yanıtla:\n\n${context}` },
      { role: 'user', content: question },
    ],
  });
  
  return response.choices[0].message.content;
}
```

### 5. Semantic Search
```typescript
// Similarity search
async function semanticSearch(query: string, items: any[]) {
  const queryEmbedding = await getEmbedding(query);
  
  // Cosine similarity
  function cosineSimilarity(a: number[], b: number[]) {
    const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
    const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
    return dot / (magA * magB);
  }

  return items
    .map(item => ({
      ...item,
      score: cosineSimilarity(queryEmbedding, item.embedding),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}
```

### 6. AI Safety & Best Practices
- Rate limiting API calls
- Input moderation (OpenAI moderation endpoint)
- Output filtering
- Cost monitoring
- Fallback responses
- Token usage tracking
- User feedback loops
- Prompt injection prevention
