
class Solution {

    private companion object {
        const val MINUTES_IN_HOUR = 60
        const val MIN_HIGH_ACCESS_FREQUENCY = 3
        const val TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY = 60
    }

    fun findHighAccessEmployees(accessTimes: List<List<String>>): List<String> {
        val nameToAccessTimesInMinutes: MutableMap<String, MutableList<Int>> = createMapNameToAccessTimesInMinutes(accessTimes)
        return extractHighAccessEmployees(nameToAccessTimesInMinutes)
    }

    private fun createMapNameToAccessTimesInMinutes(accessTimes: List<List<String>>): MutableMap<String, MutableList<Int>> {
        val nameToAccessTimesInMinutes = mutableMapOf<String, MutableList<Int>>()
        for (i in accessTimes.indices) {
            val name = accessTimes[i][0]
            val time = accessTimes[i][1]
            nameToAccessTimesInMinutes.putIfAbsent(name, mutableListOf())
            nameToAccessTimesInMinutes[name]!!.add(getTimeInMinutes(time))
        }
        return nameToAccessTimesInMinutes
    }

    private fun extractHighAccessEmployees(nameToAccessTimesInMinutes: MutableMap<String, MutableList<Int>>): MutableList<String> {
        val highAccessEmployees = mutableListOf<String>()
        for ((name, times) in nameToAccessTimesInMinutes) {

            times.sort()
            if (times.size < MIN_HIGH_ACCESS_FREQUENCY) {
                continue
            }
            for (i in 2..<times.size) {
                if (times[i] - times[i - 2] < TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY) {
                    highAccessEmployees.add(name)
                    break
                }
            }
        }
        return highAccessEmployees
    }

    private fun getTimeInMinutes(time: String): Int {
        //  original input format of time: HHMM
        val minutes = 10 * (time[time.length - 2] - '0') + (time[time.length - 1] - '0')
        val hours = 10 * (time[0] - '0') + (time[1] - '0')
        return hours * MINUTES_IN_HOUR + minutes
    }
}
