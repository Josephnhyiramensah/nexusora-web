// PM2 process for the nexusoratech.com API (same port as the old site's API).
module.exports = {
  apps: [{
    name: 'nexusora-web-api',
    cwd: __dirname,
    script: 'src/server.js',
    instances: 1,
    exec_mode: 'fork',
    env: { NODE_ENV: 'production' },
    max_memory_restart: '200M',
    time: true,
  }],
}
