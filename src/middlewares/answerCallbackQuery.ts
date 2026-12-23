import { Context } from 'telegraf'
import { answerCbQuerySafe } from '@helpers/answerCbQuery'

// Answer every callback query even if a later middleware drops the update
// or the handler throws, so the client's spinner always stops
export async function answerCallbackQuery(ctx: Context, next: () => any) {
  if (ctx.updateType !== 'callback_query') {
    return next()
  }
  try {
    return await next()
  } finally {
    await answerCbQuerySafe(ctx)
  }
}
