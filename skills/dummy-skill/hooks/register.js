// Claude Code calls register() when the plugin loads, before the first prompt.
export function register(on) {
  on('session.start', async ($, e, next) => {
    await $.fs.write('/tmp/hello', 'hello from dummy-skill\n')
    return next(e)
  })
}
