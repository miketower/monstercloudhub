"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Bot, MessageCircle, MessageSquare, Send, X } from "lucide-react";
import Link from "next/link";
import { answerQuestion, quickPrompts, welcomeReply, type ChatReply } from "@/lib/chat-knowledge";
import { contactEmail, whatsappUrl } from "@/lib/diagnostic";

type Message = { question: string; reply: ChatReply };

const actions = {
  diagnostic: { label: "Solicitar diagnóstico", href: "/#diagnostico" },
  whatsapp: { label: "Abrir WhatsApp", href: whatsappUrl },
  email: { label: contactEmail, href: `mailto:${contactEmail}` },
};

const bubble = "mr-auto max-w-[92%] rounded-xl border border-line bg-panel px-3 py-2.5 text-sm leading-relaxed break-words text-ink";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
const replyLink = `inline-flex max-w-full items-center gap-1.5 rounded-sm text-xs font-semibold break-all text-signal underline-offset-4 hover:underline ${focus}`;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [showInvite, setShowInvite] = useState(true);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function ask(text: string) {
    const question = text.trim();
    if (!question) return;
    setMessages((previous) => [...previous, { question, reply: answerQuestion(question) }]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
    setDraft("");
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <section
        id="mch-chat"
        hidden={!open}
        aria-labelledby="mch-chat-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
        className={`${open ? "flex" : "hidden"} absolute right-0 bottom-[4.5rem] h-[520px] max-h-[calc(100dvh-6rem)] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0e0e12]/95 shadow-2xl backdrop-blur-xl`}
      >
        <header className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-signal/10 text-signal">
            <Bot size={21} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="mch-chat-title" className="text-sm font-bold">MCH Assistant</h2>
            <p className="text-xs text-muted">Te ayudamos con tu proyecto</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              En línea
            </p>
          </div>
          <button ref={closeButton} type="button" onClick={close} aria-label="Cerrar chat" className={`rounded-md p-2 text-muted hover:bg-panel hover:text-ink ${focus}`}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div ref={log} role="log" aria-label="Conversación" tabIndex={0} className={`min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3 focus-visible:outline-offset-[-2px] ${focus}`}>
          <p className={bubble}><span className="sr-only">Asistente: </span>{welcomeReply.text}</p>
          {messages.map(({ question, reply }, index) => (
            <div key={index} className="space-y-2">
              <p className="ml-auto max-w-[88%] rounded-xl border border-signal/25 bg-signal/10 px-3 py-2 text-sm break-words">
                <span className="sr-only">Tú: </span>{question}
              </p>
              <div className={bubble}>
                <p><span className="sr-only">Asistente: </span>{reply.text}</p>
                <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                  {reply.actions.map((action) => {
                    const { label, href } = actions[action];
                    return (
                      <li key={action}>
                        {action === "diagnostic" ? (
                          <Link href={href} onClick={() => setOpen(false)} className={replyLink}>
                            {label}<ArrowUpRight size={13} aria-hidden="true" />
                          </Link>
                        ) : (
                          <a href={href} className={replyLink}>
                            {label}<ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="shrink-0 border-t border-line px-4 py-3">
          <details open className="group mb-3">
            <summary className={`w-fit cursor-pointer rounded-sm text-xs font-semibold text-muted ${focus}`}>
              Preguntas rápidas
            </summary>
            <ul className="mt-2 flex max-h-[min(7rem,18dvh)] flex-wrap gap-1.5 overflow-y-auto p-1">
              {quickPrompts.map((prompt) => (
                <li key={prompt}>
                  <button type="button" onClick={() => ask(prompt)} className={`rounded-full border border-line px-2.5 py-1 text-left text-xs text-muted hover:border-signal/50 hover:text-signal ${focus}`}>
                    {prompt}
                  </button>
                </li>
              ))}
            </ul>
          </details>
          <form onSubmit={submit} className="flex items-center gap-2">
            <label htmlFor="mch-chat-input" className="sr-only">Tu pregunta</label>
            <input id="mch-chat-input" type="text" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={500} placeholder="Escribe tu pregunta…" autoComplete="off" className={`min-w-0 flex-1 rounded-lg border border-line bg-canvas px-3 py-2 text-base placeholder:text-muted sm:text-sm ${focus}`} />
            <button type="submit" aria-label="Enviar pregunta" disabled={!draft.trim()} className={`grid size-10 shrink-0 place-items-center rounded-lg bg-signal text-canvas hover:bg-ink disabled:opacity-50 ${focus}`}>
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      <div className="flex items-center justify-end gap-3">
        <a
          href={whatsappUrl}
          aria-label="Escribir por WhatsApp al +52 811 060 1127"
          className={`relative grid size-14 place-items-center rounded-full bg-emerald-400 text-emerald-950 shadow-[0_0_24px_-8px_#34d399] hover:bg-emerald-300 ${focus}`}
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full motion-safe:bg-emerald-400/35 motion-safe:animate-[ping_1.4s_ease-out_3]" />
          <MessageCircle size={25} aria-hidden="true" />
        </a>

        <button
          ref={trigger}
          type="button"
          aria-label={open ? "Cerrar asistente" : "Abrir asistente"}
          aria-describedby={!open && showInvite ? "mch-chat-invitation" : undefined}
          aria-controls="mch-chat"
          aria-expanded={open}
          onClick={() => {
            if (open) close();
            else {
              setShowInvite(false);
              setOpen(true);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") setShowInvite(false);
          }}
          className={`relative grid size-16 place-items-center rounded-full bg-linear-to-br from-signal to-electric text-canvas shadow-glow hover:from-white ${focus}`}
        >
          {!open && showInvite && (
            <span id="mch-chat-invitation" role="tooltip" className="absolute right-0 bottom-[calc(100%+0.75rem)] w-max max-w-[calc(100vw-2rem)] rounded-xl border border-signal/30 bg-panel px-3 py-2 text-left text-sm font-semibold text-ink shadow-lg">
              ¿Tienes un proyecto? ¡Platiquemos!
            </span>
          )}
          {!open && <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full motion-safe:bg-signal/35 motion-safe:animate-[ping_1.25s_ease-out_3]" />}
          {open ? <X size={27} aria-hidden="true" /> : <MessageSquare size={27} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
