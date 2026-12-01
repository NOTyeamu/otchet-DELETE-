"use client";

import { Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { site } from "@/content/site";
import { getAllSoftware } from "@/lib/software";

const fieldClass =
  "w-full rounded-xl border border-input bg-transparent px-3.5 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

// The site has no backend: the form composes a letter in the visitor's mail client.
// To send messages from the page itself, post the fields to a Route Handler or a form service here.
export function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Общий вопрос");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const subject = encodeURIComponent(`${topic}${name ? ` — ${name}` : ""}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${site.contacts.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={submit} className="glass space-y-5 rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2 text-sm">
          <span className="text-muted-foreground">Как к вам обращаться</span>
          <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Имя" className="h-11 rounded-xl px-3.5" />
        </label>
        <label className="block space-y-2 text-sm">
          <span className="text-muted-foreground">Тема</span>
          <select value={topic} onChange={(event) => setTopic(event.target.value)} className={`${fieldClass} h-11`}>
            <option>Общий вопрос</option>
            {getAllSoftware().map((item) => (
              <option key={item.slug}>{item.name}</option>
            ))}
            <option>Сотрудничество</option>
          </select>
        </label>
      </div>

      <label className="block space-y-2 text-sm">
        <span className="text-muted-foreground">Сообщение</span>
        <textarea
          required
          rows={7}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Что случилось или чего не хватает? Для ошибок укажите версию программы и систему."
          className={`${fieldClass} resize-y py-3 leading-relaxed`}
        />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">Откроется ваше почтовое приложение с готовым письмом.</p>
        <Button type="submit" className="h-11 gap-2 rounded-xl px-5 font-semibold hover:bg-primary/90">
          <Send className="size-4" />
          Отправить
        </Button>
      </div>
    </form>
  );
}
