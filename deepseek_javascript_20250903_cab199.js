import wixData from 'wix-data';

// Veritabanı işlemleri
export async function veriEkle(koleksiyon, veri) {
    return await wixData.insert(koleksiyon, veri);
}

export async function veriGetir(koleksiyon, filtre = {}) {
    let sorgu = wixData.query(koleksiyon);
    
    if (filtre.alanaGore) {
        sorgu = sorgu.eq(filtre.alanaGore.alana, filtre.alanaGore.deger);
    }
    
    if (filtre.limit) {
        sorgu = sorgu.limit(filtre.limit);
    }
    
    return await sorgu.find();
}

export async function veriGuncelle(koleksiyon, id, yeniVeri) {
    return await wixData.update(koleksiyon, id, yeniVeri);
}