import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Terminal, X } from 'lucide-react'
import { getAnswer, quickPrompts, type ChatMessage } from '../lib/chat'
import { profile } from '../data/profile'

let messageId = 0
const nextId = () => `m${++messageId}`

const greeting: ChatMessage = {
  id: nextId(),
  role: 'bot',
  text: `Hey — I'm ${profile.name}'s scripted assistant. Ask about impact, experience, projects, or how to get in touch.`,
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([greeting])

  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  useEffect(() => {
    if (!open) return

    inputRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function send(text: string) {
    const value = text.trim()
    if (!value || typing) return

    setMessages((prev) => [...prev, { id: nextId(), role: 'user', text: value }])
    setInput('')
    setTyping(true)

    timer.current = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: 'bot', text: getAnswer(value) },
      ])
      setTyping(false)
    }, 550)
  }

  return (
    <>
      <div
        role="dialog"
        aria-label="Portfolio assistant"
        aria-hidden={!open}
        inert={!open}
        className={`fixed bottom-24 right-5 z-50 flex h-[min(72vh,520px)] w-[min(92vw,380px)] flex-col overflow-hidden border border-line-strong bg-panel/95 shadow-2xl shadow-black/70 backdrop-blur-xl transition-all duration-300 ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <div className="flex items-center gap-3 border-b border-line-strong px-4 py-3">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-200">
              [ assistant / online ]
            </p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">
              scripted · no api calls
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="ml-auto p-1.5 text-zinc-500 transition-colors hover:text-zinc-200"
          >
            <X size={16} />
          </button>
        </div>

        <div
          ref={logRef}
          data-lenis-prevent
          className="chat-scroll flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <p
                className={`max-w-[86%] whitespace-pre-line px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  message.role === 'user'
                    ? 'bg-accent text-ink'
                    : 'border border-line bg-white/[0.03] text-zinc-300'
                }`}
              >
                {message.text}
              </p>
            </div>
          ))}

          {typing && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1 border border-line bg-white/[0.03] px-4 py-3">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-500"
                    style={{ animationDelay: `${dot * 120}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-1.5 px-4 pb-1">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => send(prompt)}
                className="border border-line px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-400 transition-colors hover:border-accent/50 hover:text-accent"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(event) => {
            event.preventDefault()
            send(input)
          }}
          className="border-t border-line-strong p-3"
        >
          <div className="flex items-center gap-2 border border-line bg-black/40 px-3 py-2 transition-colors focus-within:border-accent/60">
            <span className="font-mono text-[11px] text-accent">›</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="ask about impact, experience…"
              aria-label="Message"
              className="w-full bg-transparent font-mono text-[12px] text-zinc-200 outline-none placeholder:text-zinc-600"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim() || typing}
              className="bg-accent p-1.5 text-ink transition-opacity disabled:opacity-30"
            >
              <ArrowUp size={15} />
            </button>
          </div>
          <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
            ask about impact · experience · availability
          </p>
        </form>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className="group fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center border border-accent/40 bg-accent text-ink shadow-[0_0_30px_rgba(163,255,107,0.18)] transition-transform hover:-translate-y-0.5"
        style={{ height: '3.25rem', width: '3.25rem' }}
      >
        {open ? <X size={19} /> : <Terminal size={19} />}
      </button>
    </>
  )
}
