/**
 * Script to generate Telegram session string
 * 
 * Usage:
 * 1. Install dependencies: npm install telegram
 * 2. Fill in your API_ID and API_HASH below
 * 3. Run: node generate-session.js
 * 4. Follow the prompts to log in
 * 5. Copy the session string to your .env file
 */

const { TelegramClient } = require('telegram');
const { StringSession } = require('telegram/sessions');
const readline = require('readline');

// Replace these with your values from https://my.telegram.org/apps
const API_ID = 20163521; // Your API ID (number)
const API_HASH = 'cafd888cadbd8c291b37889afed9cc34'; // Your API Hash (string)

if (!API_ID || !API_HASH) {
  console.error('❌ Please set API_ID and API_HASH in this file first!');
  console.error('   Get them from: https://my.telegram.org/apps');
  process.exit(1);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function generateSession() {
  console.log('📱 Telegram Session Generator\n');
  console.log('This will help you generate a session string for the worker service.\n');

  const stringSession = new StringSession('');
  const client = new TelegramClient(stringSession, API_ID, API_HASH, {
    connectionRetries: 5,
  });

  try {
    await client.start({
      phoneNumber: async () => await question('Enter your phone number (with country code, e.g., +998901234567): '),
      password: async () => await question('Enter your 2FA password (if enabled): '),
      phoneCode: async () => await question('Enter the code you received: '),
      onError: (err) => console.error('Error:', err),
    });

    const sessionString = client.session.save();
    console.log('\n✅ Session generated successfully!\n');
    console.log('📋 Copy this session string to your .env file:');
    console.log('─'.repeat(60));
    console.log(sessionString);
    console.log('─'.repeat(60));
    console.log('\nAdd it to your .env file as:');
    console.log(`TELEGRAM_SESSION_STRING=${sessionString}\n`);

    await client.disconnect();
  } catch (error) {
    console.error('❌ Error generating session:', error);
  } finally {
    rl.close();
  }
}

generateSession();
