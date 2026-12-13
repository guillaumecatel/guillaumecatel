let count = 0

/**
 * An id unique in the page, across islands. Svelte's `$props.id()` starts
 * over in every server island (`server:defer`): two islands would give
 * their parts the same ids, and Ark finds an element by its id. Shared by
 * every island, this counter does not repeat; the server's value is
 * replaced by the client's on hydration.
 */
export const uniqueId = (prefix: string) => `${prefix}-${++count}`
