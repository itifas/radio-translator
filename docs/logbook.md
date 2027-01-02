# Call signs and logbook

## Who is speaking

Every line begins with the call sign of the station. You do not have to switch anything on.

![Lines with the call signs of the stations](images/simple.png)

| You see | It means |
|---|---|
| **N0CALL** | The station said its call sign, in letters or spelled, such as "November zero Charlie Alpha Lima Lima" |
| **N0CALL?** | It was hard to hear, or it was not clear whose call sign it was |
| **Station 1** | This voice has not said its call sign yet |
| **Unknown station** | The line was too short to compare its voice |

When a station says its call sign, its **earlier lines change too**, because the app knows which lines have the same voice. In Morse it compares the tone.

## Correct a call sign

Press it, write the right one, and press **Save**. This changes every line of that voice, also the later ones. Take away the mark at **For every line of this voice** to change only one line. An empty field goes back to **Station 1**.

## The logbook

Press **Logbook** at the top. The app keeps listening while you read it.

![The logbook](images/logbook.png)

It fills by itself, with one entry for each station, frequency and time. After half an hour of silence, a station gets a new entry. Write your **frequency** in the [Advanced view](advanced.md) before you listen, because the app cannot read it from the radio.

The logbook stays on this computer, also when you close the app, until you delete it. **Save logbook** makes a CSV file, which Excel and many logging programs can open. It has the local time and the start in UTC.

These are stations you **heard**. They are not contacts you made.

## How well it works

In a test with 20 computer-made conversations of two or three English voices, with radio-like sound and noise, 136 of 156 lines ended with the right call sign. 5 had a wrong one with a question mark, 2 a wrong one without it, and 13 had none. Two voices were taken for one only once. In 1125 ordinary sentences without call signs, the app found none, as it should.

Other languages do less well: of 48 spelled call signs in German, Greek, Russian, Spanish, Italian and French, spoken by computer voices, it got 25 right, and the app had already been adjusted with them. Greek was the hardest.

Real radio is harder: accents, weak signals, and people who speak at the same time. It has not been tested with a real radio yet. Check a call sign by ear before you rely on it.
