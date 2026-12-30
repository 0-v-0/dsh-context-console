/**
 * Detached in-memory Session for unit tests.
 *
 * 0.3.x removed `Session.create`; a Session now always hangs off Session data.
 * This helper builds current-format data over an empty log and constructs the
 * Session directly, so tests keep appending events without mounting a store or
 * a persistence backend.
 */
import { buildSessionHeader, checkSessionLog, SessionId } from '@deepseek-ai/dsh-session'
import { ArraySessionData } from '@deepseek-ai/dsh-session-data'
import { Session } from '@deepseek-ai/dsh-session-store'

/** Create an unentered Session with the given id and an empty event log. */
export function createTestSession(id: string): Session {
	const sessionId = SessionId(id)
	const log = checkSessionLog(sessionId, buildSessionHeader(sessionId, {}), undefined, undefined, 'detached')
	return Session.fromData(new ArraySessionData(log, undefined as never), { mode: 'create' })
}
