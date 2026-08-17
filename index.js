function formatName(firstName, lastName) {
    return firstName + ' ' + lastName;
}

function getGreeting(timeOfDay) {
    if (timeOfDay === 'morning') return 'Good morning';
    if (timeOfDay === 'afternoon') return 'Good afternoon';
    if (timeOfDay === 'evening') return 'Good evening';
    return 'Hello';
}

function createGreeting(firstName, lastName, timeOfDay) {
    return getGreeting(timeOfDay) + ', ' + formatName(firstName, lastName);
}

module.exports = { formatName, getGreeting, createGreeting };

console.log(createGreeting('john', 'doe', 'morning'));