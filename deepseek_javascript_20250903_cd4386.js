import { fetch } from 'wix-fetch';
import { getSecret } from 'wix-secrets-backend';

// Discord Webhook entegrasyonu
export async function discordBildirimGonder(mesaj) {
    try {
        const webhookURL = await getSecret('DISCORD_WEBHOOK');
        
        const response = await fetch(webhookURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                content: `🔔 ${mesaj}`,
                username: 'VIP Oyun Botu'
            })
        });
        
        return response.ok;
    } catch (error) {
        console.error('Discord hatası:', error);
        return false;
    }
}

// Dış API bağlantısı
export async function disApiSorgu(apiUrl, ayarlar = {}) {
    try {
        const response = await fetch(apiUrl, {
            method: ayarlar.method || 'GET',
            headers: ayarlar.headers || {},
            body: ayarlar.body ? JSON.stringify(ayarlar.body) : undefined
        });
        
        return await response.json();
    } catch (error) {
        console.error('API hatası:', error);
        return null;
    }
}