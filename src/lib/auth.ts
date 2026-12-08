import { isDevBypass } from './dev'

// Living endpoint catalog for self-service auth flows that Thunder Core doesn't expose yet.
// Swap a body to a thunderCore call when its endpoint lands; callers don't change.

const noEndpoint = (fn: string): never => {
    throw new Error(`${fn}: no REST endpoint yet — set NEXT_PUBLIC_DEV_BYPASS=true to use mock data`)
}

// Future POST /auth/forgot-password { email } (app-key only, no session). Must answer the same
// way whether or not the email has an account, so callers can show one neutral message.
// Core today only has POST /auth/set-password (the completion step, needs a recovery
// access_token) and the admin-side POST /tenants/:id/members/:memberId/resend-invite.
export async function requestPasswordReset(_email: string): Promise<void> {
    if (isDevBypass()) return
    return noEndpoint('requestPasswordReset')
}
