const daysObject = document.getElementById('daysChristmas');
const hoursObject = document.getElementById('hoursChristmas');
const minutesObject = document.getElementById('minutesChristmas');
const secondsObject = document.getElementById('secondsChristmas');

function nextChristmas() {
	const now = new Date();
	let target = new Date(now.getFullYear(), 11, 25);       // 11 = December
	if (now > target) {
		target = new Date(now.getFullYear() + 1, 11, 25);
	}
	return target;
}

function countdown() {
	const totalSeconds = (nextChristmas() - new Date()) / 1000;
	
	const daysChristmas = Math.floor(totalSeconds / 3600 / 24);
	
	const hoursChristmas = Math.floor(totalSeconds / 3600) % 24;

	const minutesChristmas = Math.floor(totalSeconds / 60) % 60;

	const secondsChristmas = Math.floor(totalSeconds) % 60;

	daysObject.innerHTML = daysChristmas;
	hoursObject.innerHTML = hoursChristmas;
	minutesObject.innerHTML = minutesChristmas;
	secondsObject.innerHTML = secondsChristmas;	
}

countdown();

setInterval(countdown, 1000);

