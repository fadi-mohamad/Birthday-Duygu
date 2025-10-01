const intro = document.getElementById('intro');
const introText = document.getElementById('introText');
const mainContent = document.getElementById('mainContent');
const blowButton = document.getElementById('blowButton');
const blowMessage = document.getElementById('blowMessage');
const flames = document.querySelectorAll('.flame');
const confettiCanvas = document.getElementById('confetti');
const ctx = confettiCanvas.getContext('2d');
const extraButton = document.getElementById('extraButton');
const specialMessage = document.getElementById('specialMessage');

let confettiPieces = [];

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const introTextContent = "Bu sadece sana özel hazırlandı.";
let introIndex = 0;

function typeIntro() {
    if (introIndex < introTextContent.length) {
        introText.textContent += introTextContent.charAt(introIndex);
        introIndex++;
        setTimeout(typeIntro, 100);
    } else {
        setTimeout(() => {
            intro.style.display = 'none';
            mainContent.style.display = 'block';
        }, 1000);
    }
}

window.addEventListener('load', () => {
    typeIntro();
});

blowButton.addEventListener('click', () => {
    flames.forEach(flame => flame.style.display = 'none');
    blowButton.style.display = 'none';
    blowMessage.textContent = "Mumlar söndü 🎉";
    startConfetti();
    startHeartExplosion();
    extraButton.classList.remove('hidden');
});

extraButton.addEventListener('click', () => {
    extraButton.style.display = 'none';
    typeSpecialMessage();
});

function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

function startConfetti() {
    confettiPieces = [];
    for (let i = 0; i < 300; i++) {
        confettiPieces.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height,
            size: Math.random() * 8 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            speed: Math.random() * 3 + 1,
        });
    }
    requestAnimationFrame(updateConfetti);
}

function updateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.y += p.speed;
        if (p.y > confettiCanvas.height) {
            p.y = 0;
            p.x = Math.random() * confettiCanvas.width;
        }
    });

    requestAnimationFrame(updateConfetti);
}

function startHeartExplosion() {
    for (let i = 0; i < 100; i++) {
        createEmoji('💖');
    }
}

function createEmoji(emoji) {
    const el = document.createElement('div');
    el.textContent = emoji;
    el.style.position = 'fixed';
    el.style.left = Math.random() * window.innerWidth + 'px';
    el.style.top = Math.random() * window.innerHeight + 'px';
    el.style.fontSize = Math.random() * 30 + 20 + 'px';
    el.style.opacity = 1;
    document.body.appendChild(el);

    let y = parseFloat(el.style.top);
    let opacity = 1;

    function animate() {
        y -= 1;
        opacity -= 0.01;
        el.style.top = y + 'px';
        el.style.opacity = opacity;

        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            el.remove();
        }
    }

    animate();
}

const specialText = `Duygu...

Bilmiyorum nereden başlamalıyım ama içimde büyüyen şey sadece sevgi değil.
Seninle geçen her an, bana hayatı yeniden öğretiyor.

Bugün cuma... Yani seninle tartıştığımız gün.
O an sana “Hiçbir şey yapmayacağım” dediğimde ve sen “Kimse senden bir şey istemedi” dediğinde…
İçim öyle çok yandı ki. Ama belli etmedim.
Herkese “Gerçekten yapmayacağım” dedim ama... o cümleyi söylerken bile kalbim hep seni düşünüyordu.

Çünkü eğer beni sevmiyor olsaydın, o sözlerimden sonra gidip ağlamazdın.
O gözyaşların aktığında...
İçimden öyle çok yanına gelmek geldi ki.
Ama aynı anda kendimi durduruyordum, çünkü çok sinirliydim.
Sinirliyken yanlış bir şey söylemekten, seni istemeden kırmaktan korkuyordum.

Bir kere...
Sen nasıl düşünürsün ki, ben senin için hiçbir şey yapmam diye?..

O anda fark ettim:
Herkes senin sinirinle oynuyor…
Ama ben hep seni korumaya çalışıyorum.
Sadece mutlu ol diye, sadece bir daha üzülme diye uğraşıyorum.

Çünkü senin gözyaşların aktığında...
Benim kalbim parçalanıyor.

Seni mutlu görmek, beni daha çok mutlu ediyor.

Şu an bilmiyorum…
Barıştık mı, barışmadık mı…
Ama ne olursa olsun bu mesajım sana ulaşacak.

Kusura bakma, lafı fazla uzattım belki ama…
Göz gördü... Gönül sevdi seni.

Doğum günün kutlu olsun prensesim...
Birlikte nice mutlu yıllara. 💛💙`;

let specialIndex = 0;

function typeSpecialMessage() {
    specialMessage.classList.remove('hidden');
    if (specialIndex < specialText.length) {
        specialMessage.textContent += specialText.charAt(specialIndex);
        specialIndex++;
        setTimeout(typeSpecialMessage, 40);
    }
}
