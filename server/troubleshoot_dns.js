const dns = require('dns');

const host = '_mongodb._tcp.cluster0.vwmicab.mongodb.net';

console.log(`🔍 Attempting to resolve SRV record: ${host}`);

dns.resolveSrv(host, (err, addresses) => {
  if (err) {
    console.error('❌ Default DNS resolution failed:', err.message);
    console.log('🔄 Retrying with Google DNS (8.8.8.8)...');

    const resolver = new dns.Resolver();
    resolver.setServers(['8.8.8.8']);
    resolver.resolveSrv(host, (err2, addresses2) => {
      if (err2) {
        console.error('❌ Google DNS also failed:', err2.message);
      } else {
        console.log('✅ Google DNS successfully resolved:', addresses2);
      }
    });
  } else {
    console.log('✅ Default DNS successfully resolved:', addresses);
  }
});
