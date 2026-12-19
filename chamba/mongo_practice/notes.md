You got the data in (the second `insertMany` worked), and the errors you hit are the same few mistakes repeated. Mongo queries aren't written like SQL or like Python, so here is the pattern, and then your attempts with hints.

**The pattern**
- Method names: `find`, `findOne`, `updateOne`, `updateMany`, `deleteOne`, `deleteMany`. There is no `findMany` or `getMany`.
- Arguments are plain objects in parentheses, not wrapped in `[ ]`: `db.students.find({ ... })`.
- Inside the filter there are no `if`, `where`, or `>`/`<` signs. Equality is `{ career: "ITC" }`. Comparisons use an operator key as a nested object: `{ gpa: { $gte: 90 } }`.
- `find` takes a projection as its second argument: `find({ filter }, { field: 1 })`.
- Updates take a filter and then an update document that uses an operator: `updateOne({ filter }, { $set: { field: value } })`.

Operators to know: `$gt`, `$gte`, `$lt`, `$lte`, `$set`, `$inc`, `$push`.

**Your attempts, with hints**

| # | What went wrong | Hint |
|---|---|---|
| 1 age > 20 | `findMany`, `[ ]`, `age > 20` | Use `find`, no brackets, and the `$gt` operator inside `{ age: ... }` |
| 2 ITC, name + gpa | `getMany`, `if`, and "carrer" is misspelled | Filter `{ career: "ITC" }`, then a second argument that lists the fields to show with `1` |
| 3 knows python | `{*}`, `in` | On an array field, matching a single value like `{ skills: "python" }` already means "the array contains it" |
| 4 top 3 by gpa | (blank) | Chain `.sort({ gpa: -1 })` (`-1` is descending) and `.limit(3)` onto `find()` |
| 5 Pablo's gpa to 80 | `[ ]` and `if` | `updateOne` with the filter `{ name: "Pablo" }` and a `$set` document |
| 6 everyone's age +1 | `age + 1` isn't valid there | `updateMany` with an empty filter `{}`, and the `$inc` operator |
| 7 add "docker" to Luis | `if` and `in` | `updateOne` with the `$push` operator |
| 8 delete gpa below 80 | `where`, and you used `age` | The filter is on `gpa`, with `$lt`; then count with `countDocuments()` |

Fix them one at a time and rerun each. Send me what you get, and I'll check them.

**Shell tip:** that `[1]+ Stopped mongosh` came from `Ctrl+Z`, which suspends the program but doesn't close it. Use `Ctrl+C` to cancel a half-typed multiline query and `Ctrl+D` to exit. The old stopped session may still be running, so type `kill %1` in the terminal if you want to clear it.
