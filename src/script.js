
function carregar() {
    let msg = document.getElementById('msg')
    let imagem = document.getElementById('foto')
    let data = new Date()
    let hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12) {
        console.log('BOM DIA!!!')
    } else if (hora >= 12 && hora <= 18) {
        console.log('BOA TARDE')
    } else {
        console.log('Boa Noite')
    }
}