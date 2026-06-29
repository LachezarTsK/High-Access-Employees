
function findHighAccessEmployees(accessTimes: string[][]): string[] {
    const nameToAccessTimesInMinutes: CustomizedMap<string, number[]> = createMapNameToAccessTimesInMinutes(accessTimes);
    return extractHighAccessEmployees(nameToAccessTimesInMinutes);
};

function createMapNameToAccessTimesInMinutes(accessTimes: string[][]): CustomizedMap<string, number[]> {
    const nameToAccessTimesInMinutes = new CustomizedMap<string, number[]>();
    for (let i = 0; i < accessTimes.length; ++i) {
        const name = accessTimes[i][0];
        const time = accessTimes[i][1];
        nameToAccessTimesInMinutes.putIfAbsent(name, new Array());
        nameToAccessTimesInMinutes.get(name).push(getTimeInMinutes(time));
    }
    return nameToAccessTimesInMinutes;
}

function extractHighAccessEmployees(nameToAccessTimesInMinutes: CustomizedMap<string, number[]>): string[] {
    const highAccessEmployees: string[] = new Array();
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

function getTimeInMinutes(time: string): number {
    //  original input format of time: HHMM
    const minutes = 10 * (time.codePointAt(time.length - 2) - Util.ASCII_ZERO) + (time.codePointAt(time.length - 1) - Util.ASCII_ZERO);
    const hours = 10 * (time.codePointAt(0) - Util.ASCII_ZERO) + (time.codePointAt(1) - Util.ASCII_ZERO);
    return hours * Util.MINUTES_IN_HOUR + minutes;
}

class CustomizedMap<Key, Value> extends Map {

    putIfAbsent(key: Key, value: Value) {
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
