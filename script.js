document.addEventListener("DOMContentLoaded", function () {

  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;


  const savedTheme = localStorage.getItem("theme") || "light";
  body.classList.add(savedTheme + "-theme");
  themeToggle.textContent = savedTheme === "light" ? "🌙" : "☀️";

  themeToggle.addEventListener("click", () => {
    if (body.classList.contains("light-theme")) {
      body.classList.remove("light-theme");
      body.classList.add("dark-theme");
      themeToggle.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      body.classList.remove("dark-theme");
      body.classList.add("light-theme");
      themeToggle.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }


    body.style.transition = "all 0.5s";
    setTimeout(() => {
      body.style.transition = "";
    }, 500);
  });


  const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");


        entry.target.style.transform = "scale(1.02)";
        setTimeout(() => {
          entry.target.style.transform = "";
        }, 300);
      }
    });
  }, observerOptions);


  document
    .querySelectorAll(".timeline-item, .fact-card, .stat-big, .car-fact")
    .forEach((el) => {
      observer.observe(el);
    });


const portrait = document.getElementById("premiumPortrait");
const portraitFrame = document.querySelector(".portrait-frame");
const portraitGlitch = document.querySelector(".portrait-glitch");
const themeBtn = document.getElementById("themeToggle");


const lightPortrait = './img/lei_light.png';      
const darkPortrait = './img/lei_dark.png';       

function glitchChangePortrait() {

    document.querySelector('.portrait-frame').classList.add('glitch-active');
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            portrait.style.filter = `hue-rotate(${i * 90}deg) brightness(${1 + i * 0.3})`;
            portrait.style.transform = `skewX(${Math.sin(i) * 15}deg) scale(${1 + (i % 3) * 0.1})`;
            portrait.style.borderColor = ['#ff0000', '#00ff00', '#0000ff', '#ff00ff'][i % 4];
        }, i * 60);
    }
    
    setTimeout(() => {
        if (document.body.classList.contains('dark-theme')) {
            portrait.src = darkPortrait;
        } else {
            portrait.src = lightPortrait;
        }
        
        portrait.style.filter = 'brightness(2) contrast(2)';
        portrait.style.transform = 'scale(1.2)';
    }, 500);
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            portrait.style.filter = `hue-rotate(${i * 120}deg) invert(${i % 2})`;
            portrait.style.transform = `skewX(${-10 + i * 5}deg)`;
        }, 300 + i * 50);
    }
    
    setTimeout(() => {
        portrait.style.filter = 'none';
        portrait.style.transform = '';
        portrait.style.borderColor = '';
        portrait.style.transition = 'all 0.3s';
        document.querySelector('.portrait-frame').classList.remove('glitch-active');
    }, 500);
}

themeBtn.addEventListener('click', function() {
    setTimeout(glitchChangePortrait, 50);
});

portrait.src = lightPortrait;

if (portrait) {
    document.addEventListener("mousemove", (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 25;
        const y = (window.innerHeight / 2 - e.pageY) / 25;

        portrait.style.transform = `perspective(1000px) rotateY(${-x}deg) rotateX(${y}deg)`;
        if (portraitGlitch) {
            portraitGlitch.style.transform = `translate(${x * 2}px, ${y * 2}px)`;
        }
    });

    
}



  const phone = document.getElementById("floatingPhone");
  if (phone) {
    let rotation = 0;
    phone.addEventListener("click", () => {
      rotation += 360;
      phone.style.transform = `rotateY(${rotation}deg)`;
    });
  }


  function animateNumber(element, start, end, duration, suffix = "") {
    let current = start;
    const increment = (end - start) / (duration / 16);

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        element.textContent = end + suffix;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current) + suffix;
      }
    }, 16);
  }

  setTimeout(() => {
    animateNumber(document.getElementById("yearStat"), 1900, 1969, 2000);
    animateNumber(document.getElementById("moneyStat"), 0, 17.5, 2000, "B");
    animateNumber(document.getElementById("forbesStat"), 1, 37, 2000, "");
  }, 500);

  let konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
  let konamiIndex = 0;

  document.addEventListener("keydown", (e) => {
    if (e.keyCode === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        const msg = document.getElementById("konamiMessage");
        msg.style.display = "block";

        document.body.style.filter = "hue-rotate(180deg)";
        document.body.style.transition = "filter 1s";

        setTimeout(() => {
          msg.style.display = "none";
          document.body.style.filter = "";
        }, 5000);

        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  const easterBtn = document.getElementById("easterEgg");
  let clickCount = 0;

  easterBtn.addEventListener("click", () => {
    clickCount++;

    if (clickCount === 3) {
      for (let i = 0; i < 50; i++) {
        createFlyingIcon();
      }
      clickCount = 0;
    }
  });

  function createFlyingIcon() {
    const icon = document.createElement("div");
    icon.textContent = ["🔥", "🚀", "📱", "🏎️", "💰", "⭐"][
      Math.floor(Math.random() * 6)
    ];
    icon.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: -50px;
            font-size: 30px;
            z-index: 9999;
            animation: fall ${Math.random() * 3 + 2}s linear;
            pointer-events: none;
        `;

    document.body.appendChild(icon);

    setTimeout(() => {
      icon.remove();
    }, 5000);
  }

  const style = document.createElement("style");
  style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
            }
        }
    `;
  document.head.appendChild(style);

  console.log(
    "%c🔥 СЕКРЕТНЫЕ КОДЫ: 1969, 2010, 2024, 8888, 1337",
    "color: #ff6900; font-size: 20px; font-weight: bold"
  );
  console.log(
    "%c🎮 ПОПРОБУЙ KONAMI CODE (↑↑↓↓←→←→BA)",
    "color: #ff00ff; font-size: 16px"
  );
  console.log(
    '%c👆 ТРИ РАЗА НАЖМИ "?" ДЛЯ ДОЖДЯ',
    "color: #00ffff; font-size: 14px"
  );

  const backToTop = document.getElementById("backToTop");
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
  const btnPhones = document.getElementById("btnPhones");
  btnPhones.addEventListener("click", () => {
    window.scrollTo({
      top: 5000,
      behavior: "smooth",
    });
  });
  const btnFacts = document.getElementById("btnFacts");
  btnFacts.addEventListener("click", () => {
    window.scrollTo({
      top: 4000,
      behavior: "smooth",
    });
  });
  const btnCar = document.getElementById("btnCar");
  btnCar.addEventListener("click", () => {
    window.scrollTo({
      top: 5900,
      behavior: "smooth",
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const grid = document.querySelector("body::before");

    document.body.style.backgroundPositionY = `${scrolled * 0.5}px`;
  });

  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.2}s`;
  });

  const footer = document.querySelector("footer");
  const facts = [
    "Лэй Цзюнь спит 4 часа в сутки",
    "Xiaomi продает 4 устройства в секунду",
    "SU7 быстрее Porsche Taycan",
    "Состояние: $17.5 млрд",
    "Инвестировал в 300+ стартапов",
  ];

  footer.addEventListener("mouseenter", () => {
    const hidden = document.getElementById("secretText");
    hidden.textContent =
      "🔥 " + facts[Math.floor(Math.random() * facts.length)] + " 🔥";
  });
});


const secretCodes = {
    '1969': { 
        name: 'РОЖДЕНИЕ',
        message: '🔥 1969 - РОЖДЕНИЕ ЛЕГЕНДЫ 🔥',
        color: '#ff0000'
    },
    '2010': { 
        name: 'ОСНОВАНИЕ',
        message: '📱 2010 - РОЖДЕНИЕ XIAOMI 📱',
        color: '#ff6900'
    },
    '2024': { 
        name: 'SU7',
        message: '🏎️ 2024 - SU7 ВЫШЕЛ НА ОРБИТУ 🏎️',
        color: '#00ffff'
    },
    '8888': { 
        name: 'БОГАТСТВО',
        message: '💰 8888 - ДЕНЬГИ РЕКОЙ 💰',
        color: '#ffd700'
    },
    '1337': { 
        name: 'ЭЛИТА',
        message: '👑 1337 - ЭЛИТНЫЙ РЕЖИМ 👑',
        color: '#ff00ff'
    }
};

const phone = document.getElementById('floatingPhone');
const secretContainer = document.getElementById('secretInputContainer');
const secretInput = document.getElementById('secretInput');

let clickCount = 0;
let secretTimeout;

phone.addEventListener('click', (e) => {
    if (e.target.classList.contains('secret-input')) return;
    
    clickCount++;
    
    if (clickCount === 3) {
        secretContainer.classList.add('active');
        secretInput.focus();
        clickCount = 0;
        
        secretTimeout = setTimeout(() => {
            secretContainer.classList.remove('active');
        }, 10000);
    }
});

secretInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const code = secretInput.value;
        
        if (secretCodes[code]) {
            activateCode(code);
            secretInput.value = '';
            secretContainer.classList.remove('active');
            clearTimeout(secretTimeout);
        } else {
            secretInput.style.transform = 'translateX(5px)';
            setTimeout(() => {
                secretInput.style.transform = '';
            }, 100);
            secretInput.value = '';
        }
    }
});

function activateCode(code) {
    const data = secretCodes[code];
    
    showMessage(data.message, data.color);
    
    switch(code) {
        case '1969':
            startFireworks();
            break;
        case '2010':
            startRain();
            break;
        case '2024':
            startDrift();
            break;
        case '8888':
            startMoney();
            break;
        case '1337':
            startElite();
            break;
    }
}

function showMessage(text, color) {
    const msg = document.createElement('div');
    msg.textContent = text;
    msg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: ${color};
        color: black;
        padding: 20px 40px;
        border-radius: 50px;
        font-size: 24px;
        font-weight: 900;
        z-index: 10000;
        animation: messagePop 2s forwards;
        box-shadow: 0 0 50px ${color};
        white-space: nowrap;
    `;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2000);
}

function startFireworks() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 100);
    }
}

function createFirework() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff6900'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const firework = document.createElement('div');
    firework.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        width: 5px;
        height: 5px;
        background: ${color};
        border-radius: 50%;
        box-shadow: 0 0 50px ${color};
        animation: firework 1s forwards;
        z-index: 9999;
        pointer-events: none;
    `;
    document.body.appendChild(firework);
    
    for (let j = 0; j < 10; j++) {
        setTimeout(() => {
            const fragment = document.createElement('div');
            fragment.style.cssText = `
                position: fixed;
                left: ${firework.style.left};
                top: ${firework.style.top};
                width: 3px;
                height: 3px;
                background: ${color};
                border-radius: 50%;
                transform: rotate(${j * 36}deg) translateX(${Math.random() * 100}px);
                animation: fragmentFade 1s forwards;
                z-index: 9999;
                pointer-events: none;
            `;
            document.body.appendChild(fragment);
            setTimeout(() => fragment.remove(), 1000);
        }, 200);
    }
    
    setTimeout(() => firework.remove(), 1000);
}

function startDrift() {
    const car = document.querySelector('.car-model-image') || 
                document.getElementById('su7Image') || 
                document.querySelector('img[alt*="SU7"]');
    
    if (!car) {
        alert('Машинка не найдена!');
        return;
    }
    
    let position = 0;
    let rotation = 0;
    let direction = 1;
    
    function createSmoke(x, y) {
        const smoke = document.createElement('div');
        smoke.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: ${50 + Math.random() * 50}px;
            height: ${50 + Math.random() * 50}px;
            background: rgba(128, 128, 128, ${0.3 + Math.random() * 0.3});
            border-radius: 50%;
            filter: blur(${10 + Math.random() * 20}px);
            animation: smokeFloat ${2 + Math.random() * 2}s ease-out forwards;
            z-index: 9998;
            pointer-events: none;
        `;
        document.body.appendChild(smoke);
        setTimeout(() => smoke.remove(), 4000);
    }
    
    const driftInterval = setInterval(() => {
        position += direction * 5;
        rotation += direction * 2;
        
        if (Math.abs(position) > 30) direction *= -1;
        
        car.style.transform = `translateX(${position}px) rotate(${rotation}deg)`;
        car.style.transition = 'all 0.05s';
        
        if (Math.abs(position) > 15) {
            const rect = car.getBoundingClientRect();
            createSmoke(rect.left + rect.width * 0.2, rect.bottom - 20);
            createSmoke(rect.right - rect.width * 0.2, rect.bottom - 20);
        }
    }, 50);
    
    setTimeout(() => {
        clearInterval(driftInterval);
        car.style.transform = '';
        car.style.transition = '';
    }, 5000);
}

function startRain() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const drop = document.createElement('div');
            drop.textContent = ['📱', '⚡', '🔋', '📲', '💻', '📡', '🎮'][Math.floor(Math.random() * 7)];
            drop.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: -50px;
                font-size: ${20 + Math.random() * 20}px;
                animation: rainFall ${2 + Math.random() * 3}s linear;
                z-index: 9999;
                pointer-events: none;
                color: #ff6900;
                text-shadow: 0 0 20px #ff6900;
                transform: rotate(${Math.random() * 360}deg);
            `;
            document.body.appendChild(drop);
            setTimeout(() => drop.remove(), 5000);
        }, i * 100);
    }
}

function startMoney() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const money = document.createElement('div');
            money.textContent = ['💰', '💵', '💶', '💷', '🪙', '💎', '👑'][Math.floor(Math.random() * 7)];
            money.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: -50px;
                font-size: ${20 + Math.random() * 20}px;
                animation: rainFall ${2 + Math.random() * 3}s linear;
                z-index: 9999;
                pointer-events: none;
                color: gold;
                text-shadow: 0 0 20px gold, 0 0 40px orange;
                transform: rotate(${Math.random() * 360}deg);
            `;
            document.body.appendChild(money);
            setTimeout(() => money.remove(), 5000);
        }, i * 100);
    }
}

function startElite() {
    document.body.style.filter = 'hue-rotate(180deg) brightness(1.2)';
    document.body.style.transition = 'all 1s';
    
    const images = document.querySelectorAll('img');
    images.forEach((img, index) => {
        setInterval(() => {
            if (Math.random() > 0.7) {
                img.style.transform = `skewX(${Math.random() * 10 - 5}deg)`;
                img.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
                setTimeout(() => {
                    img.style.transform = '';
                    img.style.filter = '';
                }, 100);
            }
        }, 200 + index * 50);
    });
    
    const all = document.querySelectorAll('*');
    all.forEach(el => {
        if (el.style) {
            el.style.outline = '1px solid #ff00ff';
            el.style.outlineOffset = '-1px';
            el.style.transition = 'all 0.3s';
        }
    });
    
    setTimeout(() => {
        document.body.style.filter = '';
        all.forEach(el => {
            if (el.style) {
                el.style.outline = '';
                el.style.outlineOffset = '';
            }
        });
    }, 5000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes firework {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(50); opacity: 0; }
    }
    
    @keyframes fragmentFade {
        0% { opacity: 1; }
        100% { opacity: 0; transform: scale(0); }
    }
    
    @keyframes rainFall {
        to { transform: translateY(100vh) rotate(720deg); }
    }
    
    @keyframes smokeFloat {
        0% { transform: scale(1) translateX(0); opacity: 0.8; }
        100% { transform: scale(3) translateX(-100px) translateY(-100px); opacity: 0; }
    }
`;
document.head.appendChild(style);




const hauntedBtn = document.getElementById("easterEgg");
const hauntedContainer = document.querySelector(".haunted-btn-container");
let flyMode = false;

hauntedBtn.addEventListener("click", () => {
  if (!flyMode) {
    hauntedContainer.classList.add("fly");
    flyMode = true;

    for (let i = 0; i < 30; i++) {
      setTimeout(() => createFlyingIcon(), i * 50);
    }

    setTimeout(() => {
      hauntedContainer.classList.remove("fly");
      flyMode = false;
    }, 5000);
  }
});

hauntedBtn.addEventListener("mouseenter", () => {
  if (!flyMode) {
    const randomX = (Math.random() - 0.5) * 50;
    const randomY = (Math.random() - 0.5) * 50;
    hauntedBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
  }
});

hauntedBtn.addEventListener("mouseleave", () => {
  if (!flyMode) {
    hauntedBtn.style.transform = "";
  }
});

function createFlyingIcon() {
  const icon = document.createElement("div");
  const icons = ["🔥", "🚀", "📱", "🏎️", "💰", "⭐", "👻", "❓"];
  icon.textContent = icons[Math.floor(Math.random() * icons.length)];
  icon.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: -50px;
        font-size: ${Math.random() * 30 + 20}px;
        z-index: 9999;
        animation: fall ${Math.random() * 3 + 2}s linear;
        pointer-events: none;
        color: var(--accent);
        text-shadow: 0 0 20px var(--accent);
    `;

  document.body.appendChild(icon);

  setTimeout(() => {
    icon.remove();
  }, 5000);
}