"use strict";
SP.higher.addFilms({
  "13.29": [
    "higher_sound_echo",
    "Сначала слышен короткий сигнал, затем его отражение. Стена отодвигается перед каждым новым опытом. Почему при расстоянии 204 м звук возвращается через 1,2 с при скорости 340 м/с?|A short pulse is followed by its reflection. The wall is moved farther away before each trial. Why does the echo from 204 m away return after 1.2 s at 340 m/s?"
  ],
  "46.20": [
    "higher_sound_period",
    "Поочерёдно звучат тоны 250 и 500 Гц. На каждом графике показаны 12 мс сигнала в замедленном просмотре. Для какого тона за это время укладывается шесть периодов?|The tones alternate between 250 and 500 Hz. Each graph scans 12 ms of the signal in slow motion. Which tone fits six cycles into that interval?"
  ],
  "47.4": [
    "higher_sound_gain",
    "Синий график показывает вход, зелёный — выход усилителя в том же масштабе. Слышен выходной сигнал. Во сколько раз изменилась амплитуда при переходе от 20 к 80 мВ? Изменилась ли высота тона?|Blue shows the input and green shows the output at the same scale. You hear the output. By what factor did the amplitude change from 20 to 80 mV? Did the pitch change?"
  ],
  "47.21": [
    "higher_sound_duty",
    "Верхний уровень включает тон, нижний задаёт паузу. При периоде 500 мс сравни длительность звука для заполнения 25, 50 и 75 %. Края импульсов на слух слегка сглажены.|The high level turns the tone on and the low level creates a pause. Compare sound durations for 25%, 50% and 75% duty cycles with a 500 ms period. The pulse edges are softened for listening."
  ],
  "47.23": [
    "higher_sound_rise",
    "Линия показывает огибающую амплитуды тона. Сравни быстрое и медленное нарастание от 10 до 90 % максимума. Почему для расчёта нужно вычесть время первого пересечения порога?|The line is the amplitude envelope of a tone. Compare fast and slow rises from 10% to 90% of the maximum. Why do we subtract the time at the first threshold?"
  ],
  "47.27": [
    "higher_sound_alias",
    "Сначала звучит 700 Гц, затем 300 Гц. Цветная кривая соответствует слышимому тону. Красные точки — отсчёты через 1 мс. Почему по ним нельзя различить эти два косинуса?|You hear 700 Hz followed by 300 Hz. The highlighted curve is the tone being played. The red dots are samples taken every 1 ms. Why can these samples not distinguish the two cosines?"
  ],
  "48.9": [
    "higher_sound_beats",
    "Сначала звучат тоны 300 и 302 Гц по отдельности, затем их сумма. Справа видна огибающая амплитуды, слева складываются векторы. Чем ближе их направления, тем больше сумма по модулю. Сколько раз за секунду один вектор догоняет другой при разности частот 2 Гц?|Hear 300 Hz and 302 Hz separately and then together. The right plot shows the amplitude envelope. The vectors on the left add to a larger magnitude when they are more closely aligned. At a frequency difference of 2 Hz, how many times per second does one catch up with the other?"
  ],
  "48.12": [
    "higher_sound_decay",
    "В этой звуковой модели амплитуда тона следует за напряжением разряжающегося конденсатора. Сравни затухание при τ = 0,4 и 1,2 с. Какая доля начального напряжения останется через одну τ в обоих опытах?|In this audio model the tone amplitude follows the voltage of a discharging capacitor. Compare the decay for τ = 0.4 and 1.2 s. What fraction of the initial voltage remains after one τ in each case?"
  ],
  "48.15": [
    "higher_sound_lowpass",
    "Сначала слышна смесь четырёх частот, затем выход RC-фильтра с частотой среза 250 Гц. Столбики показывают оставшуюся долю каждой амплитуды. Как изменилась окраска звука?|First hear four frequencies together, then the output of an RC low-pass filter with a 250 Hz cutoff. The bars show the fraction of each amplitude that remains. How has the timbre changed?"
  ],
  "48.18": [
    "higher_sound_resonance",
    "Пять частот подаются по очереди при одинаковой амплитуде напряжения. Амплитуда звука пропорциональна установившейся амплитуде тока в последовательной RLC-цепи. Почему максимум приходится на 350 Гц?|Five frequencies are applied in turn at the same voltage amplitude. Sound amplitude is proportional to the steady-state current amplitude in a series RLC circuit. Why does it peak at 350 Hz?"
  ],
  "53.30": [
    "higher_sound_phase",
    "Звучит сумма двух синусоид одинаковой амплитуды с периодом 4 мс. Задержка второго сигнала меняется по шагам от 0 до 1 и 2 мс, затем возвращается через 1 мс к нулю. При каком сдвиге фаз сигналы гасят друг друга?|You hear the sum of two equal-amplitude sinusoids with a 4 ms period. The second signal’s delay goes from 0 to 1 to 2 ms, then back through 1 ms to zero. At what phase shift do the signals cancel?"
  ],
  "103.26": [
    "higher_sound_bits",
    "Розовая кривая — исходный тон, синяя — уровни после квантования. Сравни 8, 2 и 4 бита на отсчёт при одной частоте дискретизации. Для прослушивания верхние гармоники смягчены.|Pink shows the original tone and blue shows the quantised levels. Compare 8, 2 and 4 bits per sample at the same sampling rate. Upper harmonics are softened for playback."
  ]
});
