/** Opens an address in the application of the system; false when it cannot. */
export async function open(url: string) {
  const command = {
    darwin: ['open', url],
    win32: ['rundll32', 'url.dll,FileProtocolHandler', url],
  }[process.platform as string] ?? ['xdg-open', url]
  try {
    const child = Bun.spawn(command, { stdout: 'ignore', stderr: 'ignore' })
    return (await child.exited) === 0
  } catch {
    return false
  }
}

/** Copies a text with the command of the system; false when there is none. */
export async function copy(text: string) {
  const commands = {
    darwin: [['pbcopy']],
    win32: [['clip']],
  }[process.platform as string] ?? [
    ['wl-copy'],
    ['xclip', '-selection', 'clipboard'],
  ]
  for (const command of commands) {
    try {
      const child = Bun.spawn(command, {
        stdin: new Blob([text]),
        stdout: 'ignore',
        stderr: 'ignore',
      })
      if ((await child.exited) === 0) return true
    } catch {
      // Not installed: the next one.
    }
  }
  return false
}
