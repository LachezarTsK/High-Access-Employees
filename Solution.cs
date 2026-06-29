
using System;
using System.Collections.Generic;

public class Solution
{
    private static readonly int MINUTES_IN_HOUR = 60;
    private static readonly int MIN_HIGH_ACCESS_FREQUENCY = 3;
    private static readonly int TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY = 60;

    public IList<string> FindHighAccessEmployees(IList<IList<string>> accessTimes)
    {
        Dictionary<string, List<int>> nameToAccessTimesInMinutes = CreateMapNameToAccessTimesInMinutes(accessTimes);
        return ExtractHighAccessEmployees(nameToAccessTimesInMinutes);
    }

    private Dictionary<string, List<int>> CreateMapNameToAccessTimesInMinutes(IList<IList<string>> accessTimes)
    {
        Dictionary<string, List<int>> nameToAccessTimesInMinutes = [];
        for (int i = 0; i < accessTimes.Count; ++i)
        {
            string name = accessTimes[i][0];
            string time = accessTimes[i][1];
            nameToAccessTimesInMinutes.TryAdd(name, new List<int>());
            nameToAccessTimesInMinutes[name].Add(GetTimeInMinutes(time));
        }
        return nameToAccessTimesInMinutes;
    }

    private List<string> ExtractHighAccessEmployees(Dictionary<string, List<int>> nameToAccessTimesInMinutes)
    {
        List<string> highAccessEmployees = [];
        foreach (string name in nameToAccessTimesInMinutes.Keys)
        {

            List<int> times = nameToAccessTimesInMinutes[name];
            times.Sort();
            if (times.Count < MIN_HIGH_ACCESS_FREQUENCY)
            {
                continue;
            }
            for (int i = 2; i < times.Count; ++i)
            {
                if (times[i] - times[i - 2] < TIMEFRAME_IN_MINUTES_TO_CHECK_FOR_HIGH_ACCESS_FREQUENCY)
                {
                    highAccessEmployees.Add(name);
                    break;
                }
            }
        }
        return highAccessEmployees;
    }

    private int GetTimeInMinutes(string time)
    {
        //  original input format of time: HHMM
        int minutes = 10 * (time![time.Length - 2] - '0') + (time![time.Length - 1] - '0');
        int hours = 10 * (time[0] - '0') + (time[1] - '0');
        return hours * MINUTES_IN_HOUR + minutes;
    }
}
