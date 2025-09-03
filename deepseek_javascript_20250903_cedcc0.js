import { getSecret } from 'wix-secrets-backend';

// Ödeme işlemleri
export async function odemeBaslat(tutar, urunBilgisi) {
    try {
        const apiKey = await getSecret('ODEME_API_KEY');
        
        // Ödeme API'sini çağır
        const odemeResponse = await fetch('https://api.odemeservisi.com/odeme/baslat', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                amount: tutur,
                product: urunBilgisi,
                currency: 'TRY'
            })
        });
        
        return await odemeResponse.json();
    } catch (error) {
        console.error('Ödeme hatası:', error);
        return { success: false, error: 'Ödeme başlatılamadı' };
    }
}