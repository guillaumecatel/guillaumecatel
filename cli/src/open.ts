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
