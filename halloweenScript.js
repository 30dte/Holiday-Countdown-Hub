const daysHalloweenObject = document.getElementById('daysHalloween');
const hoursHalloweenObject = document.getElementById('hoursHalloween');
const minutesHalloweenObject = document.getElementById('minutesHalloween');
const secondsHalloweenObject = document.getElementById('secondsHalloween');

function nextHalloween() {
	const now = new Date()
	let target = new Date(now.getFullYear(), 9, 31);
	if (now > target) {
		target = new Date(now.getFullYear() + 1, 9, 31);
	}
	return target;
}


function halloweenCountdown() {
	const totalHalloweenSeconds = (nextHalloween() - new Date()) / 1000;

	const daysHalloween = Math.floor(totalHalloweenSeconds / 3600 / 24);
	
	const hoursHalloween = Math.floor(totalHalloweenSeconds / 3600) % 24;

	const minutesHalloween = Math.floor(totalHalloweenSeconds / 60) % 60;

	const secondsHalloween = Math.floor(totalHalloweenSeconds) % 60;

	daysHalloweenObject.innerHTML = daysHalloween;
	hoursHalloweenObject.innerHTML = hoursHalloween;
	minutesHalloweenObject.innerHTML = minutesHalloween;
	secondsHalloweenObject.innerHTML = secondsHalloween;	
}

halloweenCountdown();
setInterval(halloweenCountdown, 1000);