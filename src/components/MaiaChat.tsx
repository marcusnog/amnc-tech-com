import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Send, Sparkles, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };
const greeting = "Olá! Sou a maIA, assistente virtual da AMNC Tech. Qual ideia ou desafio você gostaria de tirar do papel?";
const apiUrl = import.meta.env.VITE_MAIA_API_URL as string | undefined;

export function MaiaChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: greeting }]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) endRef.current?.scrollIntoView({ block: "nearest" }); }, [messages, open, loading]);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  const userMessages = messages.filter(message => message.role === "user");
  const whatsapp = `https://wa.me/5585987049663?text=${encodeURIComponent(`Olá! Gostaria de conversar com a AMNC Tech sobre minha ideia:\n\n${[...userMessages.map(message => message.content), draft.trim()].filter(Boolean).join("\n\n").slice(0, 2500)}`)}`;
  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || loading) return;
    if (!apiUrl) { setError("A conversa com IA está sendo configurada. Você já pode falar com a equipe pelo WhatsApp."); return; }
    const next: Message[] = [...messages.slice(1), { role: "user", content }];
    setMessages(current => [...current, { role: "user", content }]); setDraft(""); setLoading(true); setError("");
    try {
      const response = await fetch(apiUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-20) }) });
      const data: { reply?: string; error?: string } = await response.json();
      if (!response.ok || !data.reply) throw new Error(data.error || "Não foi possível responder agora.");
      setMessages(current => [...current, { role: "assistant", content: data.reply! }]);
    } catch { setError("Não foi possível conectar à maIA agora. Tente novamente ou fale com a equipe pelo WhatsApp."); }
    finally { setLoading(false); }
  }
  return <div className="maia-widget">
    {open && <section className="maia-panel" aria-label="Conversa com a maIA" onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      <div className="maia-header"><div className="maia-avatar"><Sparkles size={19}/></div><div><strong>maIA <span>ASSISTENTE VIRTUAL</span></strong><p>Vamos conversar sobre sua ideia?</p></div><button type="button" onClick={() => setOpen(false)} aria-label="Fechar conversa"><X size={20}/></button></div>
      <div className="maia-messages" aria-live="polite" aria-relevant="additions text"><p className="maia-notice">Conversa com inteligência artificial. Evite compartilhar dados sensíveis.</p>{messages.map((message, index) => <div key={index} className={`maia-message ${message.role}`}>{message.content}</div>)}{loading && <div className="maia-message assistant">maIA está pensando…</div>}<div ref={endRef}/></div>
      {error && <p className="maia-error" role="status">{error}</p>}
      <form className="maia-form" onSubmit={send}><label className="sr-only" htmlFor="maia-input">Sua mensagem</label><input ref={inputRef} id="maia-input" value={draft} onChange={event => setDraft(event.target.value)} placeholder="Conte sua ideia..." maxLength={2000} disabled={loading}/><button type="submit" aria-label="Enviar mensagem" disabled={loading || !draft.trim()}><Send size={18}/></button></form>
      <a className="maia-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/> Continuar no WhatsApp <ArrowUpRight size={15}/></a><p className="maia-privacy">Ao enviar mensagens, elas são processadas pela OpenAI. O WhatsApp abre com suas mensagens para você revisar e enviar.</p>
    </section>}
    <button className="maia-launcher" type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={open ? "Fechar conversa com maIA" : "Conversar com maIA"}><span><Sparkles size={20}/></span><span>Fale com a <strong>maIA</strong><small>Conte sua ideia</small></span>{open && <X size={17}/>}</button>
  </div>;
}
