
/**
 * @param {string[][]} accessTimes
 * @return {string[]}
 */
var findHighAccessEmployees = function (accessTimes) {
    const nameToAccessTimesInMinutes = createMapNameToAccessTimesInMinutes(accessTimes);
    return extractHighAccessEmployees(nameToAccessTimesInMinutes);
};

/**
 * @param {string[][]} accessTimes
 * @return {CustomizedMap<string, number[]>}
 */
function createMapNameToAccessTimesInMinutes(accessTimes) {
    const nameToAccessTimesInMinutes = new CustomizedMap();
    for (let i = 0; i < accessTimes.length; ++i) {
        const name = accessTimes[i][0];
        const time = accessTimes[i][1];
        nameToAccessTimesInMinutes.putIfAbsent(name, new Array());
        nameToAccessTimesInMinutes.get(name).push(getTimeInMinutes(time));
    }
    return nameToAccessTimesInMinutes;
}

/**
 * @param {CustomizedMap<string, number[]>}nameToAccessTimesInMinutes
 * @return {string[]} accessTimes
 */
function extractHighAccessEmployees(nameToAccessTimesInMinutes) {
    const highAccessEmployees = new Array();
    for (let name of nameToAccessTimesInMinutes.keys()) {

        const times = nameToAccessTimesInMinutes.get(name);
        times.sort((x, y) => x - y);
        if (times.length < Util.MIN_HIGH_ACCESS_FREQUENCY) {
            continue;
        }
        for (let i = 2; i < times.length; ++i) {
            if (times[i] - times[i - 2] < Util.TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY) {
                highAccessEmployees.push(name);
                break;
            }
        }
    }
    return highAccessEmployees;
}

/**
 * @param {string} time
 * @return {number}
 */
function getTimeInMinutes(time) {
    //  original input format of time: HHMM
    const minutes = 10 * (time.codePointAt(time.length - 2) - Util.ASCII_ZERO) + (time.codePointAt(time.length - 1) - Util.ASCII_ZERO);
    const hours = 10 * (time.codePointAt(0) - Util.ASCII_ZERO) + (time.codePointAt(1) - Util.ASCII_ZERO);
    return hours * Util.MINUTES_IN_HOUR + minutes;
}

class CustomizedMap extends Map {

    putIfAbsent(key, value) {
        if (!this.has(key)) {
            this.set(key, value);
        }
    }
}

class Util {
    static ASCII_ZERO = 48;
    static MINUTES_IN_HOUR = 60;
    static MIN_HIGH_ACCESS_FREQUENCY = 3;
    static TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY = 60;
}
