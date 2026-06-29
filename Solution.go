
package main
import "slices"

const MINUTES_IN_HOUR = 60
const MIN_HIGH_ACCESS_FREQUENCY = 3
const TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY = 60

func findHighAccessEmployees(accessTimes [][]string) []string {
    var nameToAccessTimesInMinutes map[string]*[]int = createMapNameToAccessTimesInMinutes(accessTimes)
    return extractHighAccessEmployees(nameToAccessTimesInMinutes)
}

func createMapNameToAccessTimesInMinutes(accessTimes [][]string) map[string]*[]int {
    nameToAccessTimesInMinutes := map[string]*[]int{}
    for i := range accessTimes {
        name := accessTimes[i][0]
        time := accessTimes[i][1]
        putIfAbsent(nameToAccessTimesInMinutes, name, &[]int{})
        *nameToAccessTimesInMinutes[name] = append(*nameToAccessTimesInMinutes[name], getTimeInMinutes(time))
    }
    return nameToAccessTimesInMinutes
}

func extractHighAccessEmployees(nameToAccessTimesInMinutes map[string]*[]int) []string {
    highAccessEmployees := make([]string, 0)
    for name, times := range nameToAccessTimesInMinutes {

        slices.Sort(*times)
        if len(*times) < MIN_HIGH_ACCESS_FREQUENCY {
            continue
        }
        for i := 2; i < len(*times); i++ {
            if (*times)[i] - (*times)[i - 2] < TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY {
                highAccessEmployees = append(highAccessEmployees, name)
                break
            }
        }
    }
    return highAccessEmployees
}

func getTimeInMinutes(time string) int {
    //  original input format of time: HHMM
    minutes := int(time[len(time) - 2] - '0')*10 + int(time[len(time) - 1] - '0')
    hours := int(time[0] - '0')*10 + int(time[1] - '0')
    return hours*MINUTES_IN_HOUR + minutes
}

func containsKey[Key comparable, Value any](mapToCheck map[Key]Value, key Key) bool {
    var has bool
    _, has = mapToCheck[key]
    return has
}

func putIfAbsent[Key comparable, Value any](mapToCheck map[Key]Value, key Key, value Value) {
    if !containsKey(mapToCheck, key) {
        mapToCheck[key] = value
    }
}
