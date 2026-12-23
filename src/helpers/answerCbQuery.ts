import { Context } from 'telegraf'

export async function answerCbQuerySafe(ctx: Context, text?: string) {
  if (ctx.callbackQueryAnswered) {
    return
  }
  ctx.callbackQueryAnswered = true
  try {
    await ctx.answerCbQuery(text)
  } catch {
    // Do nothing: the query may already have expired
  }
}
