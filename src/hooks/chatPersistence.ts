// chatPersistence.ts — keeps the conversation across a page refresh.
//
// On phones a pull-down while scrolling can reload the page by accident, which
// used to drop the visitor back on the empty start screen (Ben, 2026-12-10).
// The transcript, the played tours, the follow-up chips and the tour context
// are saved to sessionStorage: per tab, gone when the tab closes, never sent
// anywhere. Saved state older than the server's own history window (two
// hours, SESSION_TTL_SECONDS in api/lib/session.ts) is ignored, so the screen
// never shows a conversation the model has already forgotten.
import { isWidgetId } from '../chat/widgetIds';
import { TOPICS } from '../chat/topics';
import type { FollowUp } from '../chat/topics';
import type { Message } from './useChatSession';

const KEY = 'viewbens-chat';
const VERSION = 1;
const MAX_AGE_MS = 2 * 60 * 60 * 1000;

export interface SavedChat {
  messages: Message[];
  playedTopics: string[];
  followUps: FollowUp[];
  pageContext: string | null;
}

interface Stored extends SavedChat {
  v: number;
  savedAt: number;
}

function cleanMessages(raw: unknown): Message[] {
  if (!Array.isArray(raw)) return [];
  const out: Message[] = [];
  for (const m of raw) {
    if (!m || typeof m !== 'object') continue;
    const { role, text, widgets, contextNote } = m as Record<string, unknown>;
    if ((role !== 'user' && role !== 'assistant') || typeof text !== 'string') continue;
    const msg: Message = { role, text };
    if (Array.isArray(widgets)) {
      const ids = widgets.filter((w): w is string => typeof w === 'string').filter(isWidgetId);
      if (ids.length > 0) msg.widgets = ids;
    }
    if (typeof contextNote === 'string') msg.contextNote = contextNote;
    out.push(msg);
  }
  // A refresh mid-reply leaves an empty assistant bubble at the end: drop it.
  while (out.length > 0) {
    const last = out[out.length - 1];
    if (last.role === 'assistant' && last.text.trim() === '' && !last.widgets) out.pop();
    else break;
  }
  return out;
}

export function loadChat(): SavedChat | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Partial<Stored>;
    if (s.v !== VERSION || typeof s.savedAt !== 'number') return null;
    if (Date.now() - s.savedAt > MAX_AGE_MS) {
      sessionStorage.removeItem(KEY);
      return null;
    }
    const messages = cleanMessages(s.messages);
    if (messages.length === 0) return null;
    return {
      messages,
      playedTopics: Array.isArray(s.playedTopics)
        ? s.playedTopics.filter((t): t is string => typeof t === 'string')
        : [],
      followUps: Array.isArray(s.followUps)
        ? s.followUps.filter(
            (f): f is FollowUp =>
              !!f &&
              typeof f.label === 'string' &&
              (f.topic === undefined || Object.hasOwn(TOPICS, f.topic)),
          )
        : [],
      pageContext: typeof s.pageContext === 'string' ? s.pageContext : null,
    };
  } catch {
    return null;
  }
}

export function saveChat(chat: SavedChat): void {
  try {
    if (chat.messages.length === 0) {
      sessionStorage.removeItem(KEY);
      return;
    }
    const stored: Stored = { v: VERSION, savedAt: Date.now(), ...chat };
    sessionStorage.setItem(KEY, JSON.stringify(stored));
  } catch {
    // Storage full or blocked (private mode): the chat still works, it just
    // won't survive a refresh.
  }
}
