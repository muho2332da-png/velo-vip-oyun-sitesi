import wixData from 'wix-data';

// Ana sistem fonksiyonu
export async function vipSistem(islem, veri = null) {
    try {
        switch (islem) {
            case 'urunleriGetir':
                return await urunleriGetir();
            
            case 'ilanVer':
                return await wixData.insert('Ilanlar', veri);
            
            case 'istatistikGetir':
                const [kullanicilar, ilanlar] = await Promise.all([
                    wixData.query('Kullanicilar').eq('cevrimici', true).count(),
                    wixData.query('Ilanlar').eq('aktif', true).count()
                ]);
                return { cevrimici: kullanicilar, aktifIlan: ilanlar };
            
            default:
                return { hata: 'Geçersiz işlem' };
        }
    } catch (error) {
        console.error('Sistem hatası:', error);
        return { hata: 'İşlem başarısız' };
    }
}

async function urunleriGetir() {
    return await wixData.query('Urunler')
        .eq('vip', true)
        .limit(10)
        .find();
}