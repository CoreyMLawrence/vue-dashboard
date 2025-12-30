module.exports = async () => {
  const vue = (await import('@vitejs/plugin-vue')).default

  return {
    plugins: [vue()],
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/tests/setup.js',
    },
  }
}
