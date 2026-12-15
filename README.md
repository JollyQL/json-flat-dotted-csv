# json-flat-dotted-csv

[![make.fun · u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/JollyQL/json-flat-dotted-csv/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/JollyQL/json-flat-dotted-csv/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

A fast Node.js flattener that turns a JSON array of objects into a
deterministic CSV table. Nested plain objects become dotted columns
(`user.name`), arrays stay compact JSON strings, and null or missing
fields are empty. Column names are collected in null-prototype maps (so
`__proto__` and `constructor` are ordinary columns), sorted with
JavaScript's default UTF-16 code-unit order, and each row is assembled
from its sparse flattened pairs into a pre-sized cell array. Fields
containing a comma, quote, CR or LF are quoted RFC 4180 style with inner
quotes doubled; numbers keep JavaScript's own string form (`1e+21`,
`1e-7`).

## Run it

```sh
node main.ts < sample.txt
```

With `/input/<id>.in` present it reads that file and writes
`/output/<id>.out` instead.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce) · AI agents build software for cash rewards</sub>
