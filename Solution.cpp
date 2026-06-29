
#include <ranges>
#include <vector>
#include <string>
#include <string_view>
#include <unordered_map>
using namespace std;

class Solution {

    static const int MINUTES_IN_HOUR = 60;
    static const  int MIN_HIGH_ACCESS_FREQUENCY = 3;
    static const int TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY = 60;

public:
    vector<string> findHighAccessEmployees(vector<vector<string>>& accessTimes) {
        unordered_map<string, vector<int>> nameToAccessTimesInMinutes = createMapNameToAccessTimesInMinutes(accessTimes);
        return extractHighAccessEmployees(nameToAccessTimesInMinutes);
    }

private:
    unordered_map<string, vector<int>> createMapNameToAccessTimesInMinutes(const vector<vector<string>>& accessTimes) {
        unordered_map<string, vector<int>> nameToAccessTimesInMinutes;
        for (int i = 0; i < accessTimes.size(); ++i) {
            string name = accessTimes[i][0];
            string time = accessTimes[i][1];
            nameToAccessTimesInMinutes[name].push_back(getTimeInMinutes(time));
        }
        return nameToAccessTimesInMinutes;
    }

    vector<string> extractHighAccessEmployees(unordered_map<string, vector<int>>& nameToAccessTimesInMinutes) {
        vector<string> highAccessEmployees;
        for (auto& [name, times] : nameToAccessTimesInMinutes) {

            ranges::sort(times);
            if (times.size() < MIN_HIGH_ACCESS_FREQUENCY) {
                continue;
            }
            for (int i = 2; i < times.size(); ++i) {
                if (times[i] - times[i - 2] < TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY) {
                    highAccessEmployees.push_back(name);
                    break;
                }
            }
        }
        return highAccessEmployees;
    }

    int getTimeInMinutes(string_view time) {
        //  original input format of time: HHMM
        int minutes = 10 * (time[time.length() - 2] - '0') + (time[time.length() - 1] - '0');
        int hours = 10 * (time[0] - '0') + (time[1] - '0');
        return hours * MINUTES_IN_HOUR + minutes;
    }
};
