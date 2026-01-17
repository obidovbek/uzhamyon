import { TelegramClient } from 'telegram';
import { StringSession } from 'telegram/sessions';
import { config } from 'dotenv';
import { sequelize } from './config/data-source';

config();

const API_ID = parseInt(process.env.TELEGRAM_API_ID || '0');
const API_HASH = process.env.TELEGRAM_API_HASH || '';
const SESSION_STRING = process.env.TELEGRAM_SESSION_STRING || '';

const hasTelegramCredentials = API_ID && API_HASH && SESSION_STRING;

// Initialize Telegram client (only if credentials are provided)
let client: TelegramClient | null = null;
if (hasTelegramCredentials) {
  const stringSession = new StringSession(SESSION_STRING);
  client = new TelegramClient(stringSession, API_ID, API_HASH, {
    connectionRetries: 5,
  });
} else {
  console.warn('⚠️  Telegram credentials not provided. Worker will run in database-only mode.');
  console.warn('   Set TELEGRAM_API_ID, TELEGRAM_API_HASH, and TELEGRAM_SESSION_STRING to enable Telegram automation.');
}

async function initializeWorker() {
  try {
    // Initialize database connection
    await sequelize.authenticate();
    console.log('✅ Database connection initialized');

    if (hasTelegramCredentials && client) {
      // Connect to Telegram
      await client.connect();
      console.log('✅ Telegram client connected');

      // Get and display user info
      const me = await client.getMe();
      console.log(`✅ Logged in as: ${me.firstName} ${me.lastName || ''} (@${me.username || 'no username'})`);

      // Start processing orders
      console.log('🔄 Worker started, ready to process orders...');
      
      // TODO: Implement order processing logic
      // This would poll the database for pending automated orders
      // and use client.sendMessage() or client.invoke() to gift Premium
    } else {
      console.log('🔄 Worker started in database-only mode (Telegram automation disabled)');
      // Worker can still process manual orders or other tasks that don't require Telegram
    }

  } catch (error) {
    console.error('❌ Worker initialization error:', error);
    process.exit(1);
  }
}

// Start worker
initializeWorker();

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully...');
  if (client && client.connected) {
    await client.disconnect();
  }
  await sequelize.close();
  process.exit(0);
});
