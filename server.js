import 'dotenv/config'
import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json({ limit: '100kb' }))

const knowledge = {
  name: 'Muhammad Shahzaib',
  role: 'Software Engineer, AI Engineer, and Agentic AI Developer',
  education: 'BSCS student at the University of Engineering and Technology (UET), Lahore, 2024–Present',
  experience: 'Junior Software Engineer Intern at Al-Khawarizmi Institute of Computer Science (KICS), Lahore; software development project experience with multiple software houses',
  training: 'Agentic AI course at Bano Qabil, Lahore',
  skills: 'Python, C++, C#, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express, REST APIs, MongoDB, Git, GitHub, AI, Machine Learning, NLP, Computer Vision, Agentic AI, LLMs, Prompt Engineering, RAG Fundamentals',
  projects: 'University Job Portal, Thesis Management Portal, FindAI missing-person identification system, and AI-based road damage detection system',
  contact: 'sunnyawan7717@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammad-shahzaib-04a778327/',
  github: 'https://github.com/sunnyawan169',
  location: 'Lahore, Pakistan',
}

function fallbackReply(message) {
  const q = message.toLowerCase()
  if (/hello|hi\b|hey\b/.test(q)) return "Hi! I'm Shahzaib's AI Portfolio Assistant. I can help with his skills, projects, experience, education, or contact details."
  if (/skill|technolog|stack|language|programming/.test(q)) return `Muhammad works with ${knowledge.skills}.`
  if (/project|findai|portal|road|thesis/.test(q)) return `His featured projects include ${knowledge.projects}. FindAI uses Python, FastAPI, React, TypeScript, InsightFace, OpenCV, and SQLAlchemy for AI-based missing-person identification.`
  if (/agentic|llm|prompt|rag/.test(q)) return `Muhammad has studied Agentic AI, LLMs, prompt engineering, AI agents, RAG fundamentals, and intelligent workflows through Bano Qabil training and ongoing self-directed exploration.`
  if (/experience|intern|work|kics/.test(q)) return `${knowledge.experience}. His areas include software development practices, application development, debugging, problem-solving, and professional collaboration.`
  if (/education|university|uet|study|student/.test(q)) return knowledge.education
  if (/contact|email|linkedin|github|hire|location/.test(q)) return `You can email ${knowledge.contact}, connect on LinkedIn: ${knowledge.linkedin}, or view GitHub: ${knowledge.github}. Location: ${knowledge.location}.`
  if (/who|about|background/.test(q)) return `Muhammad Shahzaib is a ${knowledge.role}. He is pursuing ${knowledge.education} and is focused on scalable software and practical AI solutions.`
  return 'I do not have enough verified information about that yet. I can help with Muhammad’s skills, projects, experience, education, training, or contact details.'
}

app.post('/api/chat', async (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 1000) : ''
  if (!message) return res.status(400).json({ error: 'Message is required' })

  const apiKey = process.env.OPENAI_API_KEY
  if (apiKey) {
    try {
      const response = await fetch(process.env.OPENAI_API_URL || 'https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
          temperature: 0.3,
          messages: [
            { role: 'system', content: `Answer only with this portfolio knowledge: ${JSON.stringify(knowledge)}. If unknown, say you do not have verified information. Be concise and professional.` },
            { role: 'user', content: message },
          ],
        }),
      })
      if (response.ok) {
        const data = await response.json()
        return res.json({ reply: data.choices?.[0]?.message?.content || fallbackReply(message) })
      }
    } catch {
      // Use the profile-grounded local fallback.
    }
  }
  res.json({ reply: fallbackReply(message) })
})

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body || {}
  if ([name, email, subject, message].some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ error: 'All fields are required' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  if (String(message).length > 5000) return res.status(400).json({ error: 'Message is too long' })
  res.json({ success: true })
})

const port = Number(process.env.PORT || 3001)
app.listen(port, () => console.log(`Portfolio API listening on http://localhost:${port}`))
