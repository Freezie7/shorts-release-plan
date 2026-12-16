import { readFileSync } from 'node:fs';

const file = new URL('./plan.tsv', import.meta.url);
const [header, ...lines] = readFileSync(file, 'utf8').trimEnd().split(/\r?\n/);

if (header !== 'date\ttime\tplatform\tvideo') {
  console.error('Ожидаются столбцы date, time, platform и video.');
  process.exit(1);
}

const plan = lines.map((line) => {
  const [date, time, platform, video] = line.split('\t');
  return { date, time, platform, video };
});

plan.sort((first, second) =>
  (first.date + first.time).localeCompare(second.date + second.time)
);

const slots = new Map();

for (const { date, time, platform, video } of plan) {
  console.log([date, time, platform, video].join(' | '));

  const key = [date, time, platform].join('\t');
  if (slots.has(key)) {
    console.error(`Занятое время: ${video} и ${slots.get(key)}`);
    process.exitCode = 1;
  } else {
    slots.set(key, video);
  }
}

