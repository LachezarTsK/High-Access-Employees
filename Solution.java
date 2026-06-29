
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Solution {

    private static final int MINUTES_IN_HOUR = 60;
    private static final int MIN_HIGH_ACCESS_FREQUENCY = 3;
    private static final int TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY = 60;

    public List<String> findHighAccessEmployees(List<List<String>> accessTimes) {
        Map<String, List<Integer>> nameToAccessTimesInMinutes = createMapNameToAccessTimesInMinutes(accessTimes);
        return extractHighAccessEmployees(nameToAccessTimesInMinutes);
    }

    private Map<String, List<Integer>> createMapNameToAccessTimesInMinutes(List<List<String>> accessTimes) {
        Map<String, List<Integer>> nameToAccessTimesInMinutes = new HashMap<>();
        for (int i = 0; i < accessTimes.size(); ++i) {
            String name = accessTimes.get(i).get(0);
            String time = accessTimes.get(i).get(1);
            nameToAccessTimesInMinutes.putIfAbsent(name, new ArrayList<>());
            nameToAccessTimesInMinutes.get(name).add(getTimeInMinutes(time.toCharArray()));
        }
        return nameToAccessTimesInMinutes;
    }

    private List<String> extractHighAccessEmployees(Map<String, List<Integer>> nameToAccessTimesInMinutes) {
        List<String> highAccessEmployees = new ArrayList<>();
        for (String name : nameToAccessTimesInMinutes.keySet()) {

            List<Integer> times = nameToAccessTimesInMinutes.get(name);
            Collections.sort(times);
            if (times.size() < MIN_HIGH_ACCESS_FREQUENCY) {
                continue;
            }
            for (int i = 2; i < times.size(); ++i) {
                if (times.get(i) - times.get(i - 2) < TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY) {
                    highAccessEmployees.add(name);
                    break;
                }
            }
        }
        return highAccessEmployees;
    }

    private int getTimeInMinutes(char[] time) {
        //  original input format of time: HHMM
        int minutes = 10 * (time[time.length - 2] - '0') + (time[time.length - 1] - '0');
        int hours = 10 * (time[0] - '0') + (time[1] - '0');
        return hours * MINUTES_IN_HOUR + minutes;
    }
}
