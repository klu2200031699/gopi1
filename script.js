let select = e => document.querySelector(e);
let selectAll = e => document.querySelectorAll(e);

const face01 = select("#face01").getAttribute("d"),
	face02 = select("#face01").getAttribute("d"),

	handSec01 = select("#handSec01").getAttribute("d"),
	handSec02 = select("#handSec02").getAttribute("d"),
	sec = select("#sec"),

	handMin01 = select("#handMin01").getAttribute("d"),
	handMin02 = select("#handMin02").getAttribute("d"),
	min = select("#min"),

	handHr01 = select("#handHr01").getAttribute("d"),
	handHr02 = select("#handHr02").getAttribute("d"),
	hr = select("#hr");

gsap.set("#face", { attr: { d: face01 } });
gsap.set("#hand-sec", { attr: { d: handSec01 } });
gsap.set("#hand-min", { attr: { d: handMin01 } });
gsap.set("#hand-hr", { attr: { d: handHr01 } });

window.onload = function () { startAnimation(); };

function startAnimation() {

	setTimeSec();
	setTimeMinHr();
	gsap.set([".gsapWrapper", ".vline"], { autoAlpha: 1, });

	gsap.to(".cw.t24", 1, { rotation: "-=15", transformOrigin: "50% 50%", ease: "bounce", onComplete: function () { this.invalidate().delay(1).restart(true); } });
	gsap.to(".cw.t20", 1, { rotation: "-=18", transformOrigin: "50% 50%", ease: "bounce", onComplete: function () { this.invalidate().delay(1).restart(true); } });
	gsap.to(".ccw.t12", 1, { rotation: "+=30", transformOrigin: "50% 50%", ease: "bounce", onComplete: function () { this.invalidate().delay(1).restart(true); } });
	gsap.to(min, 0.5, {
		rotation: getMinRotation, transformOrigin: "50% 50%", ease: "none", onComplete: function () {

			if (gsap.getProperty(min, "rotation") >= 360)
				gsap.set(min, { rotation: 0, transformOrigin: "50% 50%" });
			this.invalidate().delay(5).restart(true);

		}
	});

	gsap.to(hr, 0.5, {
		rotation: getHrRotation, transformOrigin: "50% 50%", ease: "none", onComplete: function () {

			if (gsap.getProperty(hr, "rotation") >= 360)
				gsap.set(hr, { rotation: 0, transformOrigin: "50% 50%" });
			this.invalidate().delay(5).restart(true);

		}
	});

	gsap.to(sec, 0.5, {
		rotation: geSecRotation, transformOrigin: "50% 50%", ease: "bounce", onComplete: function () {

			setTimeSec();
			if (gsap.getProperty(sec, "rotation") >= 360)
				gsap.set(sec, { rotation: 0, transformOrigin: "50% 50%" });
			this.invalidate().delay(0.).restart(true);

		}
	});


	let tg0 = gsap.timeline({ repeat: -1, repeatDelay: 5, defaults: { duration: 0.5, ease: "power1.out" } })
		.to("#face", {
			morphSVG: "#face02",
			repeat: 4,
			yoyo: true,
			onComplete() {
				tg0.repeatDelay(gsap.utils.random(4, 8, 0.25));
			}
		});

	let tg1 = gsap.timeline({ repeat: -1, repeatDelay: 5, defaults: { duration: 1.5, ease: "bounce" } })
		.delay(1)
		.call(() => {
			let rotation = parseFloat(gsap.getProperty(sec, "rotation").toFixed(1));
			if ((rotation > 30 && rotation < 150) || (rotation > 210 && rotation < 330)) {
				gsap.timeline({ repeat: 0, defaults: { duration: 0.25, ease: "bounce.in" } })
					.to("#hand-sec", { morphSVG: "#handSec02" })
					.to("#hand-sec", { morphSVG: "#handSec01" });
			}
		})
		.set(sec, {
			onComplete() {
				tg1.repeatDelay(gsap.utils.random(6, 10, 0.25));
				tg1.delay(0);
			}
		});


	let tg2 = gsap.timeline({ repeat: -1, repeatDelay: 5, defaults: { duration: 1.5, ease: "bounce" } })
		.delay(5)
		.call(() => {
			let rotation = parseFloat(gsap.getProperty(min, "rotation").toFixed(1));
			if ((rotation > 5 && rotation < 175) || (rotation > 185 && rotation < 355)) {
				gsap.timeline({ repeat: 0, defaults: { duration: 0.25, ease: "bounce.in" } })
					.to("#hand-min", { morphSVG: "#handMin02" })
					.to("#hand-min", { morphSVG: "#handMin01" });
			}
		})
		.set(min, {
			onComplete() {
				tg2.repeatDelay(gsap.utils.random(6, 10, 0.25));
				tg2.delay(0);
			}
		});

	let tg3 = gsap.timeline({ repeat: -1, repeatDelay: 5, defaults: { duration: 1.5, ease: "bounce" } })
		.delay(7)
		.call(() => {
			let rotation = parseFloat(gsap.getProperty(hr, "rotation").toFixed(1));
			if ((rotation > 2 && rotation < 178) || (rotation > 182 && rotation < 358)) {
				changingHr = true;
				gsap.timeline({ repeat: 0, defaults: { duration: 0.25, ease: "bounce.in" } })
					.to("#hand-hr", { morphSVG: "#handHr02" })
					.to("#hand-hr", { morphSVG: "#handHr01" });
			}
		})
		.set(hr, {
			onComplete() {
				tg3.repeatDelay(gsap.utils.random(6, 10, 0.25));
				tg3.delay(0);
			}
		});

	function setTimeSec() {

		gsap.set(sec, { rotation: geSecRotation, transformOrigin: "50% 50%" });

	};
	function setTimeMinHr() {

		gsap.set(min, { rotation: getMinRotation, transformOrigin: "50% 50%" });
		gsap.set(hr, { rotation: getHrRotation, transformOrigin: "50% 50%" });

	};

	function geSecRotation() {

		let seconds = new Date().getSeconds();
		let rotation = seconds * 6;
		let scaleXSec = gsap.getProperty(sec, "scaleX");

		let difference = Math.abs(gsap.getProperty(sec, "rotation") - rotation);
		if (difference >= 12)
			gsap.set(sec, { rotation: rotation, transformOrigin: "50% 50%" });

		if ((rotation >= 180 && rotation < 360) && (scaleXSec == 1))
			gsap.to(sec, { scaleX: -1, duration: 0.25 });
		else if ((rotation < 180 || rotation >= 360) && (scaleXSec == -1))
			gsap.to(sec, { scaleX: 1, duration: 0.25 });

		return rotation;

	};
	function getMinRotation() {

		let newDateTime = new Date();
		let rotation = newDateTime.getMinutes() * 6 + newDateTime.getSeconds() * 6 / 59;
		let scaleXMin = gsap.getProperty(min, "scaleX");

		let difference = Math.abs(gsap.getProperty(min, "rotation") - rotation);
		if (difference >= 5)
			gsap.set(min, { rotation: rotation, transformOrigin: "50% 50%" });

		if ((rotation >= 180 && rotation < 360) && (scaleXMin == 1))
			gsap.to(min, { scaleX: -1, duration: 0.25 });
		else if ((rotation < 180 || rotation >= 360) && (scaleXMin == -1))
			gsap.to(min, { scaleX: 1, duration: 0.25 });

		return rotation;

	};

	function getHrRotation() {

		let newDateTime = new Date();
		let rotation = (newDateTime.getHours() % 12) * 30 + newDateTime.getMinutes() * 0.5;
		let scaleHr = gsap.getProperty(hr, "scaleX");

		let difference = Math.abs(gsap.getProperty(hr, "rotation") - rotation);
		if (difference >= 5)
			gsap.set(hr, { rotation: rotation, transformOrigin: "50% 50%" });

		if ((rotation >= 180 && rotation < 360) && (scaleHr == 1))
			gsap.to(hr, { scaleX: -1, duration: 0.25 });
		else if ((rotation < 180 || rotation >= 360) && (scaleHr == -1))
			gsap.to(hr, { scaleX: 1, duration: 0.25 });

		return rotation;

	};

}

// Epic Digital Clock and Date
function updateDigitalClock() {
    const timeElement = document.getElementById("time");
    const dateElement = document.getElementById("date");
    
    if(!timeElement || !dateElement) return;

    const now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    timeElement.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = now.toLocaleDateString('en-US', options);
}

setInterval(updateDigitalClock, 1000);
updateDigitalClock();

// Epic Spiderweb Particle System
const canvas = document.getElementById("spiderweb-canvas");
const ctx = canvas.getContext("2d");

let particlesArray;

// Mouse interaction tracking
let mouse = {
    x: undefined,
    y: undefined,
    radius: 150
};

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

window.addEventListener('mouseout', function() {
    mouse.x = undefined;
    mouse.y = undefined;
});

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize',
    function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }
);

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    
    update() {
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }
        
        // Mouse interaction
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            // Particles flee from the mouse for an epic effect
            const directionX = forceDirectionX * force * 5;
            const directionY = forceDirectionY * force * 5;
            
            this.x -= directionX;
            this.y -= directionY;
        }
        
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 9000;
    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 2) - 1;
        let directionY = (Math.random() * 2) - 1;
        let color = '#66fcf1';
        
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0,0,innerWidth, innerHeight);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connectParticles();
}

function connectParticles() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let dx = particlesArray[a].x - particlesArray[b].x;
            let dy = particlesArray[a].y - particlesArray[b].y;
            let distance = dx * dx + dy * dy;
            
            if (distance < (canvas.width/7) * (canvas.height/7)) {
                opacityValue = 1 - (distance/20000);
                if(opacityValue > 0) {
                    ctx.strokeStyle = 'rgba(102, 252, 241,' + opacityValue + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
        
        // Draw epic colored line to mouse
        if (mouse.x && mouse.y) {
            let mdx = particlesArray[a].x - mouse.x;
            let mdy = particlesArray[a].y - mouse.y;
            let mdistance = mdx * mdx + mdy * mdy;
            if (mdistance < 25000) {
                let mOpacity = 1 - (mdistance/25000);
                ctx.strokeStyle = 'rgba(255, 0, 128, ' + mOpacity + ')';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
}

initParticles();
animateParticles();