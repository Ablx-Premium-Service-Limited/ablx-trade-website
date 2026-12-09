import { blogPathForPost } from '#blog-slug'
import { isUuid, throwSupabaseError } from '../../utils/blogPosts.js'
import { notifyBlogPaths } from '../../utils/indexnow.js'

export default defineEventHandler(async (event) => {
  try {
    assertSameOrigin(event)
    requireAdmin(event)

    const { id } = event.context.params

    if (!id || !isUuid(id)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid post ID'
      })
    }

    const supabase = getSupabaseAdmin()
    const { data: existing, error: findError } = await supabase
      .from('blog_posts')
      .select('id, slug, title, status')
      .eq('id', id)
      .maybeSingle()

    if (findError) throwSupabaseError(findError, 'Failed to delete post')

    if (!existing) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Post not found or already deleted'
      })
    }

    const { error } = await supabase.from('blog_posts').delete().eq('id', id)

    if (error) throwSupabaseError(error, 'Failed to delete post')

    if (existing.status === 'published') {
      await notifyBlogPaths([blogPathForPost(existing)])
    }

    return {
      success: true,
      message: 'Post deleted successfully',
      deletedId: id,
      deletedCount: 1
    }
  } catch (error) {
    if (error.statusCode) throw error

    console.error('Error deleting post:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to delete post: ' + error.message
    })
  }
})
