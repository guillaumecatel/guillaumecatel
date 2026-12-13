import { createContext } from 'svelte'

interface CommentContext {
  /** Id of the author's name, which names the comment. */
  readonly authorId: string
}

const [getCommentContext, setCommentContext, hasCommentContext] =
  createContext<CommentContext>()

export { setCommentContext }

/** The context of the comment, if the part is in one. */
export const useCommentContext = (): CommentContext | undefined =>
  hasCommentContext() ? getCommentContext() : undefined
