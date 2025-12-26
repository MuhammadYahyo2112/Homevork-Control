import axios from 'axios';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8067824971:AAEsmLqLFe13HihoH45rnUg5w8jq8mAfjy4';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '1091525532';

export async function sendTelegramMessage(message) {
  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    await axios.post(url, {
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [[
          { text: '✅ Tasdiqlash', callback_data: 'approve' },
          { text: '❌ Rad etish', callback_data: 'reject' }
        ]]
      }
    });
    
    return { success: true };
  } catch (error) {
    console.error('Telegram xatosi:', error.response?.data || error.message);
    return { success: false, error: error.message };
  }
}

export function formatRegistrationMessage(data) {
  const { fullName, role, childName, childUsername, groupId } = data;
  
  let message = `🆕 <b>Yangi ro'yxatdan o'tish so'rovi</b>\n\n`;
  message += `👤 <b>Ism Familiya:</b> ${fullName}\n`;
  message += `🎭 <b>Rol:</b> ${getRoleName(role)}\n`;
  
  if (role === 'parent' && childName) {
    message += `\n👶 <b>Farzand ma'lumotlari:</b>\n`;
    message += `   - Ism: ${childName}\n`;
    message += `   - Username: ${childUsername}\n`;
  }
  
  if (groupId) {
    message += `🎓 <b>Guruh ID:</b> ${groupId}\n`;
  }
  
  message += `\n📅 <b>Sana:</b> ${new Date().toLocaleString('uz-UZ')}\n`;
  message += `\n⚠️ <b>Adminga eslatma:</b> Ushbu so'rovni admin paneldan tasdiqlang!`;
  
  return message;
}

function getRoleName(role) {
  const roles = {
    'teacher': '👨‍🏫 O\'qituvchi',
    'student': '👨‍🎓 O\'quvchi',
    'parent': '👨‍👩‍👧 Ota-ona'
  };
  return roles[role] || role;
}
