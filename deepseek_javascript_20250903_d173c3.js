// Yardımcı fonksiyonlar
export function formatPara(miktar, kur = 'TRY') {
    return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: kur
    }).format(miktar);
}

export function tarihFormatla(tarih) {
    return new Date(tarih).toLocaleDateString('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

export function guvenliHtml(metin) {
    const div = document.createElement('div');
    div.textContent = metin;
    return div.innerHTML;
}