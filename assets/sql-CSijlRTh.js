var e={schema_version:1,track_id:`sql`,lang:`sql`,lessons:[{id:`theory-sql-rows`,version:3,concept_id:`sql-rows`,title:`Row conditions and NULL`,minutes:18,level:`입문`,steps:[{type:`explain`,id:`table-select`,title:`Taking columns out of a table`,body:"A database keeps data in tables. A horizontal row is one record, and a vertical column holds values of the same kind. `SELECT column FROM table;` takes only the listed columns from every row and builds a result table, and `*` in the column spot means all columns. The `--` lines at the top are comments that do not run; they show the whole input with `CREATE TABLE`, which makes the table, and `INSERT INTO`, which adds rows.",code:`-- Full input data (SQLite)
-- CREATE TABLE pets(name, age);
-- INSERT INTO pets VALUES('Bean',5);
-- INSERT INTO pets VALUES('Star',2);
-- INSERT INTO pets VALUES('Moon',9);
SELECT name FROM pets;
SELECT * FROM pets;`,trace:["`-- Full input data (SQLite)` → the comments below are the whole input, run in SQLite (a small database)","`-- CREATE TABLE pets(name, age);` → makes a pets table with two columns","`-- INSERT INTO pets VALUES('Bean',5);` → puts values in column order to make one row; text goes in single quotes","`SELECT name FROM pets;` → only the name column → **Bean, Star, Moon**","`SELECT * FROM pets;` → every column. The first result line holds the column names, and each line below is one row with cells split by `|`"],output:`name
Bean
Star
Moon

name | age
Bean | 5
Star | 2
Moon | 9
`,mistake:"Thinking `SELECT` changes the table. It only shows a new result table, so after `SELECT name` the pets table still has its age column.",in_code:"Use `SELECT *` to look at a table you have never seen. Inside a program, list only the columns you need so the result keeps its shape even if columns are added."},{type:`explain`,id:`notation`,title:`Writing a result table on one line`,body:"`COUNT(*)` returns the number of rows, and `SUM(column)` returns the total of that column, each as a single value. This app writes a small result table on one line: one value is `3`, several columns in one row go in parentheses in column order like `(3, 16)`, and several rows in one column go top to bottom in square brackets like `['Bean', 'Star']`. A query that picks out rows uses square brackets even when one row is left, like `['Bean']`, or none, like `[]`. Text goes in single quotes and a missing value is written `NULL`. The brackets only help fit the result on one line, so typing `3, 16` without them is the same answer.",code:`-- Full input data (SQLite)
-- CREATE TABLE pets(name, age);
-- INSERT INTO pets VALUES('Bean',5);
-- INSERT INTO pets VALUES('Star',2);
-- INSERT INTO pets VALUES('Moon',9);
SELECT COUNT(*) FROM pets;
SELECT COUNT(*), SUM(age)
FROM pets;
SELECT name FROM pets;
SELECT SUM(age) AS total
FROM pets;`,trace:["`SELECT COUNT(*) FROM pets;` → three rows, one value → **3**","`SELECT COUNT(*), SUM(age)` → 5 + 2 + 9 = 16, two columns in one row → **(3, 16)**","`SELECT name FROM pets;` → three rows in one column → **['Bean', 'Star', 'Moon']**","`SUM(age) AS total` → `AS name` only sets the result column's name → column total, value **16**"],output:`COUNT(*)
3

COUNT(*) | SUM(age)
3 | 16

name
Bean
Star
Moon

total
16
`,mistake:"Writing several columns of one row in square brackets. `[3, 16]` means 3 and 16 sit one above the other in one column; two columns in one row is `(3, 16)`.",in_code:"When Python runs SQL, `fetchall()` (which fetches every result row) returns a list with each row in parentheses, like `[(3, 16)]`."},{type:`example`,id:`theory-sql-rows-ex1`,kind:`choice`,title:`Totals for two books`,prompt:`Pick the one-line form of this SQL's result.`,code:`-- Full input data (SQLite)
-- CREATE TABLE book(name, page);
-- INSERT INTO book VALUES('River',92);
-- INSERT INTO book VALUES('Forest',48);
SELECT COUNT(*), SUM(page)
FROM book;`,output:`COUNT(*) | SUM(page)
2 | 140
`,choices:[`(140, 2)`,`140`,`(2, 140)`,`[2, 140]`],answer:`(2, 140)`,feedback:{"[2, 140]":`Did you think two values side by side in one row go in square brackets, like values stacked in one column?`,"(140, 2)":`Did you think the order inside the parentheses has nothing to do with the column order in SELECT?`,140:`Did you think only the last of the two expressions in SELECT ends up in the result?`},explanation:`COUNT(*) counts two rows, giving 2, and SUM(page) is 92 + 48 = 140. Two columns in one row go in parentheses in SELECT order, so it is (2, 140).`,card:`notation`},{type:`explain`,id:`order-limit`,title:`Sorting and cutting from the front`,body:"`ORDER BY column` lines rows up from the smallest value, and adding `DESC` after the column puts the largest first. `ORDER BY a DESC, b` uses b only to order rows whose a is equal, and DESC applies only to the one column right before it. `LIMIT n` keeps only the first n rows of the sorted result, and adding `OFFSET m` skips the first m rows before keeping n. Text sorts alphabetically, and without ORDER BY the result order is not guaranteed.",code:`-- Full input data (SQLite)
-- CREATE TABLE game(name, pt);
-- INSERT INTO game VALUES('Bean',31);
-- INSERT INTO game VALUES('Star',28);
-- INSERT INTO game VALUES('Moon',31);
-- INSERT INTO game VALUES('Sun',35);
SELECT name FROM game
ORDER BY pt DESC, name;
SELECT name FROM game
ORDER BY pt DESC, name
LIMIT 2 OFFSET 2;`,trace:["`ORDER BY pt DESC, name` → highest score first, and Bean and Moon, tied at 31, go in name order → **Sun, Bean, Moon, Star**",`The sort uses pt, but the result shows only the name column listed in SELECT`,"`LIMIT 2 OFFSET 2` → in the same order, skip the first two rows (Sun, Bean) and take the next two → **Moon, Star**"],output:`name
Sun
Bean
Moon
Star

name
Moon
Star
`,mistake:"Thinking OFFSET is a value or an ID to skip. `OFFSET 2` skips the first two rows of the sorted result, so ORDER BY decides what gets left out.",in_code:"You often see `LIMIT 20 OFFSET 40` (page three at 20 per page) in code that splits a list into pages, and `ORDER BY column DESC LIMIT 1` to take the single largest row."},{type:`explain`,id:`where`,title:`Picking rows with WHERE`,body:"`WHERE condition` comes after FROM and keeps only rows where the condition is true. Comparisons are `=`, `<>` (not equal; `!=` works too), `<`, `<=`, `>`, `>=`, and `>=` and `<=` also keep rows equal to the boundary. `AND` is true when both sides are true and `OR` when at least one is, but AND binds first, so `a OR b AND c` means `a OR (b AND c)`. The writing order is `SELECT` → `FROM` → `WHERE` → `ORDER BY` → `LIMIT`; conditions on groups of rows (`HAVING`) come in the next lesson.",code:`-- Full input data (SQLite)
-- CREATE TABLE zoo(id, kind, age);
-- INSERT INTO zoo VALUES(1,'bear',5);
-- INSERT INTO zoo VALUES(2,'bird',2);
-- INSERT INTO zoo VALUES(3,'bear',9);
-- INSERT INTO zoo VALUES(4,'bear',3);
SELECT id FROM zoo
WHERE kind = 'bird' OR kind = 'bear'
  AND age >= 5 ORDER BY id;
SELECT id FROM zoo
WHERE (kind = 'bird' OR kind = 'bear')
  AND age >= 5 ORDER BY id;`,trace:["`kind = 'bird' OR kind = 'bear' AND age >= 5` → AND binds first, so 'a bird' or 'a bear aged 5 or more' → id 1, right at the boundary of 5, stays → **[1, 2, 3]**","Id 4, a bear aged 3, drops out because `age >= 5` is false","`(kind = 'bird' OR kind = 'bear') AND age >= 5` → the parentheses go first, so 'a bird or bear aged 5 or more' → the 2-year-old bird drops out → **[1, 3]**"],output:`id
1
2
3

id
1
3
`,mistake:"Thinking it is evaluated left to right. `a OR b AND c` is not `(a OR b) AND c`. When unsure, add parentheses to make the meaning clear.",in_code:"If you add a search condition with `OR` after `WHERE deleted = 0` (rows not deleted) and forget the parentheses, deleted rows get mixed into the result."},{type:`example`,id:`theory-sql-rows-ex2`,kind:`choice`,title:`Picking bread and cake stock`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE box(id, kind, qty);
-- INSERT INTO box VALUES(1,'bread',9);
-- INSERT INTO box VALUES(2,'cake',4);
-- INSERT INTO box VALUES(3,'bread',3);
-- INSERT INTO box VALUES(4,'cake',7);
SELECT id FROM box
WHERE qty > 8 OR kind = 'cake'
  AND qty < 5
ORDER BY id;`,output:`id
1
2
`,choices:[`[2, 4]`,`[1, 2, 3, 4]`,`[1, 2]`,`[2]`],answer:`[1, 2]`,feedback:{"[2]":`Did you group left to right and evaluate qty > 8 OR kind = 'cake' first?`,"[2, 4]":`Did you think AND pairs with the first condition qty > 8 instead of kind = 'cake' right before it?`,"[1, 2, 3, 4]":`Did you think AND, like OR, only needs one condition to be true?`},explanation:`AND binds first, so the condition is qty > 8 OR (kind = 'cake' AND qty < 5). Id 1 with qty 9 stays through the first part, and among the cakes only id 2 with qty 4 meets the second part, so it is [1, 2].`,card:`where`},{type:`explain`,id:`null`,title:`Comparing with NULL gives 'unknown'`,body:"NULL is not 0 or empty text; it means 'no value'. Comparing NULL with `=`, `<>`, `>=` and the like is neither true nor false but 'unknown' (NULL), and since WHERE keeps only true rows, that row drops out. Unknown OR true is true, unknown AND false is false, and anything else stays unknown. Find NULL with `IS NULL` or `IS NOT NULL`; in SQLite, `a IS b` is true when the two are equal or both NULL. `SELECT expr, expr` without FROM makes one row of those values, with true shown as 1 and false as 0.",code:`-- Full input data (SQLite)
-- CREATE TABLE pets(id, owner);
-- INSERT INTO pets VALUES(1,'Min');
-- INSERT INTO pets VALUES(2,NULL);
-- INSERT INTO pets VALUES(3,'Jun');
SELECT id FROM pets
WHERE owner <> 'Min';
SELECT id FROM pets
WHERE owner IS NULL;
SELECT NULL = NULL, NULL IS NULL,
  5 IS NULL;`,trace:["`WHERE owner <> 'Min'` → id 1 is false, id 3 is true, and id 2 is unknown so it drops out → **[3]**","`WHERE owner IS NULL` → the right way to find rows with no owner → **[2]**","`NULL = NULL` → unknown, so **NULL**. That is why `WHERE owner = NULL` keeps no rows at all","`NULL IS NULL`, `5 IS NULL` → true if both are NULL, false if only one is → **1**, **0**"],output:`id
3

id
2

NULL = NULL | NULL IS NULL | 5 IS NULL
NULL | 1 | 0
`,mistake:"Thinking a 'not equal' condition keeps NULL rows. `owner <> 'Min'` is unknown for a row with no owner, so that row drops out too. To keep it, add `OR owner IS NULL`.",in_code:"You often see `WHERE deleted_at IS NULL` (rows not deleted yet). `WHERE memo = NULL` raises no error and just returns an empty result, which makes it hard to notice."},{type:`example`,id:`theory-sql-rows-ex3`,kind:`choice`,title:`At least or less than`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE quiz(id, pt);
-- INSERT INTO quiz VALUES(1,80);
-- INSERT INTO quiz VALUES(2,55);
-- INSERT INTO quiz VALUES(3,NULL);
SELECT id FROM quiz
WHERE pt >= 60 OR pt < 60
ORDER BY id;`,output:`id
1
2
`,choices:[`[3]`,`[1, 2]`,`[1, 2, 3]`,`[]`],answer:`[1, 2]`,feedback:{"[1, 2, 3]":`Did you think a row whose pt is NULL must fall into either 'at least 60' or 'less than 60'?`,"[]":`Did you think one NULL row makes the WHERE condition unknown for every row?`,"[3]":`Did you think WHERE keeps rows where the condition is unknown rather than true?`},explanation:`Id 1 (80) stays because pt >= 60 is true, and id 2 (55) because pt < 60 is true. For id 3 both comparisons are against NULL and unknown, and unknown OR unknown never becomes true, so it drops out.`,card:`null`},{type:`explain`,id:`like`,title:`Matching text shapes with LIKE`,body:"`LIKE 'pattern'` checks whether text fits the pattern's shape. In a pattern, `%` means zero or more characters and `_` means exactly one character. So `'Max%'` matches Max alone, but `'Max_'` needs exactly one more character after Max. NULL compared with LIKE is still unknown, so it drops out.",code:`-- Full input data (SQLite)
-- CREATE TABLE pets(name);
-- INSERT INTO pets VALUES('Max');
-- INSERT INTO pets VALUES('Maxi');
-- INSERT INTO pets VALUES('BigMax');
-- INSERT INTO pets VALUES(NULL);
SELECT name FROM pets
WHERE name LIKE 'Max%';
SELECT name FROM pets
WHERE name LIKE 'Max_';`,trace:["`LIKE 'Max%'` → starts with Max followed by zero or more characters → **Max, Maxi**","`LIKE 'Max_'` → exactly one character after Max → **Maxi**. Max has nothing after it, so it drops out",`BigMax does not start with Max, so it fits neither pattern, and the NULL row drops out too`],output:`name
Max
Maxi

name
Maxi
`,mistake:"Thinking `_`, like `%`, can match no character. `_` always takes up exactly one character.",in_code:"You often see `%` on both sides, like `LIKE '%@%'`, to find values that contain something anywhere. SQLite's LIKE ignores upper and lower case for English letters."},{type:`explain`,id:`values`,title:`Making a value per row: COALESCE · NULLIF · CASE`,body:"Any calculation with NULL, like `5 + NULL`, gives NULL. `COALESCE(a, b)` returns b if a is NULL and a otherwise, and `NULLIF(a, b)` returns NULL if a and b are equal and a otherwise, so `x / NULLIF(y, 0)` is NULL when y is 0 (other databases raise an error on division by 0). `CASE WHEN condition THEN value … ELSE value END` returns the value of the first true WHEN from the top, the ELSE value if none is true, and NULL if there is no ELSE. All three only make a value per row and never delete rows, and you can replace NULL before comparing, as in `WHERE COALESCE(x, 0) <> 3`.",code:`-- Full input data (SQLite)
-- CREATE TABLE trips(km, hours);
-- INSERT INTO trips VALUES(12,3);
-- INSERT INTO trips VALUES(8,2);
-- INSERT INTO trips VALUES(5,0);
-- INSERT INTO trips VALUES(6,NULL);
SELECT COALESCE(hours, 1) AS h,
  km / NULLIF(hours, 0) AS speed,
  CASE WHEN hours > 2 THEN 'long'
  WHEN hours > 0 THEN 'short'
  ELSE 'none' END AS len
FROM trips;`,trace:["`COALESCE(hours, 1)` → only the fourth row, which is NULL, becomes 1; 0 is a value and stays → **3, 2, 0, 1**","`km / NULLIF(hours, 0)` → the 0 row divides by NULL and gives NULL, and the NULL row is NULL too → **4, 4, NULL, NULL**","`CASE WHEN hours > 2 … WHEN hours > 0 …` → in the first row both WHENs are true, so the first one wins: **long**; the second row is **short**",`The 0 and NULL rows match no WHEN, so they get ELSE → **none**. There is no WHERE, so all four rows stay`],output:`h | speed | len
3 | 4 | long
2 | 4 | short
0 | NULL | none
1 | NULL | none
`,mistake:`Thinking CASE or COALESCE deletes rows that do not match. These expressions only change the value in each row, so the row count stays the same. WHERE is what picks rows.`,in_code:"Report queries use `COALESCE(discount, 0)` to turn a missing discount into 0 and `CASE WHEN score >= 60 THEN 'pass' ELSE 'retake' END` to attach a label."},{type:`example`,id:`theory-sql-rows-ex4`,kind:`choice`,title:`Bag weight fees`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE bags(id, kg);
-- INSERT INTO bags VALUES(1,3);
-- INSERT INTO bags VALUES(2,12);
-- INSERT INTO bags VALUES(3,7);
SELECT CASE
  WHEN kg > 10 THEN 'extra'
  WHEN kg > 5 THEN 'normal'
END AS fee FROM bags ORDER BY id;`,output:`fee
NULL
extra
normal
`,choices:[`['extra', 'normal']`,`[NULL, 'normal', 'normal']`,`['', 'extra', 'normal']`,`[NULL, 'extra', 'normal']`],answer:`[NULL, 'extra', 'normal']`,feedback:{"['extra', 'normal']":`Did you think CASE removes rows that match no WHEN from the result?`,"[NULL, 'normal', 'normal']":`Did you think that when several WHENs are true, the last one's value is chosen?`,"['', 'extra', 'normal']":`Did you think empty text goes in when there is no ELSE?`},explanation:`For 12 kg the first WHEN kg > 10 is true, so it gets the first true value 'extra'; 7 kg gets 'normal' from the second WHEN. 3 kg matches no WHEN and there is no ELSE, so it becomes NULL, and the row is not deleted.`,card:`values`},{type:`explain`,id:`in-list`,title:`Comparing with a list using IN`,body:"`x IN (a, b)` is the same as `x = a OR x = b`, and `x NOT IN (a, b)` the same as `x <> a AND x <> b`. So if a NOT IN list has NULL, `x <> NULL` is unknown and no row can be true (IN is still true when a matching value is there, even with NULL in the list). The list can be a subquery `(SELECT column FROM table)` that returns one column, and a value repeated in the list does not add rows. With an empty list, IN is always false and NOT IN is always true, even when x is NULL.",code:`-- Full input data (SQLite)
-- CREATE TABLE pets(name, age);
-- INSERT INTO pets VALUES('Bean',5);
-- INSERT INTO pets VALUES('Star',2);
-- INSERT INTO pets VALUES(NULL,7);
SELECT name FROM pets
WHERE name IN ('Star', 'Star', 'Sun');
SELECT name FROM pets
WHERE name NOT IN ('Star', NULL);
SELECT age FROM pets
WHERE name NOT IN (SELECT name
  FROM pets WHERE age > 8);`,trace:["`IN ('Star', 'Star', 'Sun')` → Star is in the list twice but is checked once → one row, **Star**","`NOT IN ('Star', NULL)` → for Bean `Bean <> NULL` is unknown, Star is false, and the row whose name is NULL is unknown too → **(no rows)**","`(SELECT name FROM pets WHERE age > 8)` → no pet is older than 8, so the list is empty","`NOT IN (empty list)` → every row is true, even the one whose name is NULL → **5, 2, 7**"],output:`name
Star

name
(no rows)

age
5
2
7
`,mistake:`Thinking NULL in a NOT IN list is ignored. That single NULL makes every row unknown or false, so the result is empty.`,in_code:"You often see lines that list allowed values, like `WHERE status IN ('pending', 'shipped')`. If a subquery list might contain NULL, use NOT EXISTS from the next card."},{type:`explain`,id:`exists`,title:`Checking for a match with EXISTS`,body:"`EXISTS (SELECT …)` is true if the query in parentheses returns at least one row and false if it returns none. It only checks whether rows exist, so the inside is usually written `SELECT 1`, and when the inner condition uses a column of the outer row, it is checked again for each outer row. In `FROM pets AS p`, p is a nickname for the table, and `p.name` means 'the name column of table p'. Unlike NOT IN, with `NOT EXISTS` an inner NULL simply fails to match, so rows without a match stay as they should.",code:`-- Full input data (SQLite)
-- CREATE TABLE pets(name);
-- INSERT INTO pets VALUES('Bean');
-- INSERT INTO pets VALUES('Star');
-- CREATE TABLE vet(pet);
-- INSERT INTO vet VALUES('Bean');
-- INSERT INTO vet VALUES(NULL);
SELECT name FROM pets WHERE
name NOT IN (SELECT pet FROM vet);
SELECT name FROM pets AS p
WHERE NOT EXISTS (SELECT 1
  FROM vet WHERE vet.pet = p.name);`,trace:["`name NOT IN (SELECT pet FROM vet)` → the list is (Bean, NULL), so even for Star `Star <> NULL` is unknown → **(no rows)**","Bean → there is a row with `vet.pet = 'Bean'`, so EXISTS is true and NOT EXISTS is false; it drops out",`Star → no row matches, and the NULL row's comparison is unknown, so it is not a match → NOT EXISTS is true → **Star**`],output:`name
(no rows)

name
Star
`,mistake:`Thinking a NULL in the inner table empties a NOT EXISTS result too. The NULL row just never counts as a match.`,in_code:"Queries like 'find students who have not turned in homework' often take the shape `NOT EXISTS (SELECT 1 FROM submissions WHERE submissions.student = s.id)`."},{type:`example`,id:`theory-sql-rows-ex5`,kind:`choice`,title:`Clubs that have members`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE clubs(name);
-- INSERT INTO clubs VALUES('book');
-- INSERT INTO clubs VALUES('ball');
-- INSERT INTO clubs VALUES('art');
-- CREATE TABLE signups(club);
-- INSERT INTO signups VALUES('ball');
-- INSERT INTO signups VALUES('ball');
-- INSERT INTO signups VALUES('art');
-- INSERT INTO signups VALUES(NULL);
SELECT name FROM clubs AS c
WHERE EXISTS (SELECT 1 FROM signups
  WHERE signups.club = c.name)
ORDER BY name;`,output:`name
art
ball
`,choices:[`['art', 'ball', 'ball']`,`['art', 'ball', 'book']`,`[]`,`['art', 'ball']`],answer:`['art', 'ball']`,feedback:{"['art', 'ball', 'ball']":`Did you think that if the inner query finds two rows, the outer row shows up twice?`,"['art', 'ball', 'book']":`Did you think SELECT 1 always returns 1, so EXISTS is true for every row?`,"[]":`Did you think EXISTS can never be true when the inner table has a NULL?`},explanation:`Ball and art have rows with the same name in signups, so EXISTS is true; book has none, so it is false. EXISTS only checks whether a row exists, so ball appears once even with two signups, and the NULL row matches no club.`,card:`exists`},{type:`explain`,id:`set-ops`,title:`UNION · EXCEPT and WITH`,body:"`UNION` combines the results of two SELECTs and keeps each identical row once, which also collapses duplicates inside one side. `UNION ALL` keeps everything, `EXCEPT` removes rows on the left that are also on the right and keeps each once, and all three treat NULLs as equal. `WITH name AS (SELECT …)` gives a result a name so it can be used like a table within that statement, and commas let you make several. A SELECT in parentheses (a subquery) that returns a single value can be used as a value in that spot.",code:`-- Full input data (SQLite)
-- CREATE TABLE jan(item);
-- INSERT INTO jan VALUES('apple');
-- INSERT INTO jan VALUES('apple');
-- INSERT INTO jan VALUES(NULL);
-- CREATE TABLE feb(item);
-- INSERT INTO feb VALUES('pear');
-- INSERT INTO feb VALUES(NULL);
SELECT item FROM jan UNION
SELECT item FROM feb ORDER BY item;
SELECT item FROM jan EXCEPT
SELECT item FROM feb;
WITH x AS (SELECT item FROM jan
  UNION ALL SELECT item FROM feb)
SELECT (SELECT COUNT(*) FROM x);`,trace:["`… UNION … ORDER BY item` → keeps one each of the repeated apple and the NULLs on both sides, and the final ORDER BY sorts the whole combined result → **NULL, apple, pear** (SQLite puts NULL first; PostgreSQL and Oracle put it last)","`… EXCEPT …` → of jan's apple and NULL, removes NULL because feb has it too, and keeps apple once → **apple**","`WITH x AS (… UNION ALL …)` → names the five rows, duplicates included, x","`(SELECT COUNT(*) FROM x)` → the SELECT in parentheses returns the value 5, and the outer SELECT makes one row with it → **5**"],output:`item
NULL
apple
pear

item
apple

(SELECT COUNT(*) FROM x)
5
`,mistake:`Thinking UNION only collapses rows repeated between the two results. It deduplicates the whole combined result, so rows repeated within one side also become one.`,in_code:"When gathering tables from several months, use `UNION ALL` to count repeated records too and `UNION` for a list of distinct values. A result named with WITH is also called a CTE."},{type:`example`,id:`theory-sql-rows-ex6`,kind:`choice`,title:`Dishes served over two days`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE mon(dish);
-- INSERT INTO mon VALUES('broth');
-- INSERT INTO mon VALUES('rice');
-- INSERT INTO mon VALUES('broth');
-- CREATE TABLE tue(dish);
-- INSERT INTO tue VALUES('rice');
-- INSERT INTO tue VALUES('stew');
SELECT dish FROM mon UNION
SELECT dish FROM tue
ORDER BY dish;`,output:`dish
broth
rice
stew
`,choices:[`['rice']`,`['broth', 'rice', 'stew']`,`['broth', 'broth', 'rice', 'rice', 'stew']`,`['broth', 'broth', 'rice', 'stew']`],answer:`['broth', 'rice', 'stew']`,feedback:{"['broth', 'broth', 'rice', 'rice', 'stew']":`Did you think UNION keeps repeated rows too, like UNION ALL?`,"['broth', 'broth', 'rice', 'stew']":`Did you think UNION only collapses rows repeated between the two results and leaves repeats within one side?`,"['rice']":`Did you think UNION keeps only rows found in both results?`},explanation:`UNION combines the two results and then keeps each identical row once. Broth, served twice on Monday, and rice, served on both days, each stay only once, giving broth, rice, stew.`,card:`set-ops`},{type:`summary`,points:["`SELECT column FROM table` builds a result table from the chosen columns. Results are written on one line like `3`, `(3, 16)`, `['Bean', 'Star']`, and dropping the brackets is the same answer.","`WHERE` keeps only rows where the condition is true, and AND binds before OR. After sorting with `ORDER BY … DESC`, `LIMIT` and `OFFSET` cut from the front.","Comparing with NULL is unknown, so the row drops out of WHERE. Find NULL with `IS NULL` and swap it for another value with `COALESCE`.","`COALESCE`, `NULLIF` and `CASE` only make a value per row and never delete rows. In LIKE, `%` is zero or more characters and `_` is exactly one.","A NULL in a `NOT IN` list leaves no rows, and an empty list leaves every row. Check for a match with `EXISTS` or `NOT EXISTS`.","`UNION` keeps identical rows once, `UNION ALL` keeps them all, and `EXCEPT` removes rows also on the right. `WITH` gives a result a name."]}],covers:{"sql-where-01":[`where`,`order-limit`],"sql-null-01":[`null`,`where`],"sql-where-02":[`in-list`,`null`],"sql-null-02":[`values`,`notation`],"sql-exists-20261017":[`exists`,`null`],"sql-union-rows-20261020":[`set-ops`,`notation`],"sql-like-width-20261021":[`like`],"sql-nullsafe-is-20261022":[`null`],"sql-offset-page-20261023":[`order-limit`],"sql-except-set-20261024":[`set-ops`],"sql-rows-foundation-01":[`where`,`notation`],"sql-rows-foundation-02":[`null`,`notation`],"sql-rows-foundation-03":[`order-limit`,`table-select`],"sql-rows-foundation-04":[`in-list`,`notation`],"sql-rows-transfer-02":[`values`,`null`],"sql-condition-order-20261019":[`where`,`null`],"sql-case-values-20261021":[`values`],"sql-membership-duplicates-20261021":[`in-list`,`null`],"sql-nullif-ratio-20261023":[`values`],"sql-empty-membership-20261023":[`in-list`,`notation`],"sql-clause-order-form-01":[`where`,`order-limit`],"sql-null-compare-form-01":[`null`,`where`],"sql-where-03":[`like`,`where`],"sql-where-04":[`order-limit`],"sql-where-05":[`values`,`null`,`where`],"sql-where-06":[`exists`,`in-list`,`null`],"sql-where-07":[`null`,`values`]}},{id:`theory-sql-aggregation`,version:3,concept_id:`sql-aggregation`,title:`SQL aggregation`,minutes:19,level:`입문`,steps:[{type:`explain`,id:`agg-null`,title:`Aggregate functions skip NULL`,body:"`SUM` (total), `AVG` (average), `MIN` (smallest), `MAX` (largest) and `COUNT` (how many) are aggregate functions; they shrink many rows into one value. `COUNT(*)` counts rows, but `COUNT(column)`, SUM, AVG, MIN and MAX leave out rows where that column is NULL. So AVG's divisor is not the row count but the number of non-NULL values, and SQLite's AVG always returns a decimal (in SQL Server, AVG of an integer column is an integer too). Each column is aggregated on its own, so `MAX(item)` is not the name of the heaviest row but the name that comes last alphabetically.",code:`-- Full input data (SQLite)
-- CREATE TABLE bag(item, kg);
-- INSERT INTO bag VALUES('book',4);
-- INSERT INTO bag VALUES('jam',9);
-- INSERT INTO bag VALUES('pen',NULL);
SELECT COUNT(*), COUNT(kg),
  SUM(kg), AVG(kg) FROM bag;
SELECT MIN(kg), MAX(kg),
  MAX(item) FROM bag;`,trace:["`COUNT(*)` → row count **3**. `COUNT(kg)` → leaves out pen, whose kg is NULL → **2**","`SUM(kg), AVG(kg)` → skipping NULL, 4 + 9 = 13 and 13 / 2 → **13, 6.5**","`MIN(kg), MAX(kg)` → skipping NULL → **4, 9**","`MAX(item)` → compares the names and takes the last one, **pen**. That is the name of the row whose weight is NULL"],output:`COUNT(*) | COUNT(kg) | SUM(kg) | AVG(kg)
3 | 2 | 13 | 6.5

MIN(kg) | MAX(kg) | MAX(item)
4 | 9 | pen
`,mistake:"Thinking AVG treats NULL as 0 and divides by the row count. NULL is left out of the divisor too. To count it as 0, convert it first, as in `AVG(COALESCE(kg, 0))`.",in_code:"If you need the name of the heaviest item, take that whole row with `ORDER BY kg DESC LIMIT 1`. Writing `MAX(kg)` and `MAX(item)` together mixes values from different rows."},{type:`example`,id:`theory-sql-aggregation-ex1`,kind:`choice`,title:`Distance run over four days`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE runs(day, km);
-- INSERT INTO runs VALUES(1,3);
-- INSERT INTO runs VALUES(2,NULL);
-- INSERT INTO runs VALUES(3,5);
-- INSERT INTO runs VALUES(4,7);
SELECT COUNT(km), AVG(km)
FROM runs;`,output:`COUNT(km) | AVG(km)
3 | 5.0
`,choices:[`(4, 5.0)`,`(3, 3.75)`,`(3, 5.0)`,`(4, 3.75)`],answer:`(3, 5.0)`,feedback:{"(4, 3.75)":`Did you think COUNT(km) and AVG treat NULL as 0 and count it?`,"(4, 5.0)":`Did you think COUNT(column), like COUNT(*), also counts NULL rows?`,"(3, 3.75)":`Did you think AVG divides the total by the row count including the NULL row?`},explanation:`Leaving out day 2, whose km is NULL, there are three values, 3, 5 and 7, so COUNT(km) is 3. AVG also skips NULL: (3 + 5 + 7) / 3 = 5.0.`,card:`agg-null`},{type:`explain`,id:`empty`,title:`When there are no rows and when every value is NULL`,body:"An aggregate SELECT returns one result row even when no rows are left. Then COUNT is 0, but SUM, AVG, MIN and MAX have no values to work with and are NULL. If rows exist but every value is NULL, SUM is still NULL, while `SUM(COALESCE(won, 0))` turns each row into 0 before adding and gives 0. With no rows at all, that COALESCE never runs and the result is NULL, so if you need 0, convert on the outside with `COALESCE(SUM(won), 0)`.",code:`-- Full input data (SQLite)
-- CREATE TABLE tips(day, won);
-- INSERT INTO tips VALUES(1,NULL);
-- INSERT INTO tips VALUES(2,NULL);
-- INSERT INTO tips VALUES(3,NULL);
SELECT COUNT(*), SUM(won),
  SUM(COALESCE(won, 0)) FROM tips;
SELECT COUNT(*), SUM(won),
  COALESCE(SUM(won), 0),
  SUM(COALESCE(won, 0))
FROM tips WHERE day > 5;`,trace:["`FROM tips;` → won is NULL in all three rows → COUNT(*) is **3**, and SUM(won) has nothing to add, so **NULL**","`SUM(COALESCE(won, 0))` → each NULL becomes 0, then 0 + 0 + 0 → **0**","`WHERE day > 5` → no rows are left but the result is still one row; COUNT(*) is **0** and SUM(won) is **NULL**","`COALESCE(SUM(won), 0)` → turns the NULL that SUM returned into 0 → **0**. The inner COALESCE has no rows to convert → **NULL**"],output:`COUNT(*) | SUM(won) | SUM(COALESCE(won, 0))
3 | NULL | 0

COUNT(*) | SUM(won) | COALESCE(SUM(won), 0) | SUM(COALESCE(won, 0))
0 | NULL | 0 | NULL
`,mistake:`Thinking SUM is 0 when there are no rows. With nothing to add, SUM is NULL. If you need 0, wrap it in COALESCE on the outside.`,in_code:"In AI-written sales queries you often see the total wrapped, as in `COALESCE(SUM(price), 0) AS total`. It makes days with no matching rows show 0 instead of NULL."},{type:`example`,id:`theory-sql-aggregation-ex2`,kind:`choice`,title:`Days with heavy rain`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE rain(day, mm);
-- INSERT INTO rain VALUES(1,3);
-- INSERT INTO rain VALUES(2,NULL);
SELECT COUNT(*), MAX(mm),
  COALESCE(SUM(mm), 0)
FROM rain WHERE mm > 50;`,output:`COUNT(*) | MAX(mm) | COALESCE(SUM(mm), 0)
0 | NULL | 0
`,choices:[`(0, NULL, 0)`,`(0, 0, 0)`,`(NULL, NULL, 0)`,`(0, NULL, NULL)`],answer:`(0, NULL, 0)`,feedback:{"(0, 0, 0)":`Did you think MAX also returns 0 when there are no rows?`,"(NULL, NULL, 0)":`Did you think COUNT(*) also returns NULL when there are no rows?`,"(0, NULL, NULL)":`Did you think the outer COALESCE cannot change the NULL that SUM returned?`},explanation:`No row has mm > 50, so there are no rows to aggregate. The result is still one row: COUNT(*) is 0 and MAX has nothing to pick, so it is NULL. SUM is NULL too, but the outer COALESCE turns it into 0.`,card:`empty`},{type:`explain`,id:`distinct`,title:`Counting each value once with DISTINCT`,body:"`COUNT(DISTINCT column)` counts how many different values there are, and `SUM(DISTINCT column)` adds each value only once. DISTINCT removes duplicates by looking at the value in the parentheses, not the whole row, and it neither counts nor adds NULL. Text with different upper and lower case counts as different values; adding `column COLLATE NOCASE` compares English letters without regard to case.",code:`-- Full input data (SQLite)
-- CREATE TABLE tags(tag, pt);
-- INSERT INTO tags VALUES('Cat',3);
-- INSERT INTO tags VALUES('cat',3);
-- INSERT INTO tags VALUES('CAT',5);
-- INSERT INTO tags VALUES('Dog',4);
-- INSERT INTO tags VALUES(NULL,5);
SELECT COUNT(DISTINCT tag) AS a,
  COUNT(DISTINCT tag COLLATE NOCASE)
  AS b FROM tags;
SELECT SUM(pt), SUM(DISTINCT pt),
  COUNT(DISTINCT pt) FROM tags;`,trace:["`COUNT(DISTINCT tag)` → NULL is left out, and Cat, cat, CAT and Dog are all different text → **4**","`COLLATE NOCASE` → ignoring case leaves two kinds, cat and dog → **2**","`SUM(pt)` → 3 + 3 + 5 + 4 + 5 = **20**. `SUM(DISTINCT pt)` → adds only the different values 3, 5 and 4 → **12**","`COUNT(DISTINCT pt)` → three kinds: 3, 5, 4 → **3**"],output:`a | b
4 | 2

SUM(pt) | SUM(DISTINCT pt) | COUNT(DISTINCT pt)
20 | 12 | 3
`,mistake:"Thinking DISTINCT only collapses rows that are entirely the same. `SUM(DISTINCT pt)` adds a pt value once even when the tags differ.",in_code:"In a log table `COUNT(*)` is the number of records and `COUNT(DISTINCT person_column)` the number of different people, so report code often computes the two side by side. `COLLATE NOCASE` is SQLite syntax; MySQL and SQL Server usually ignore case from the start and treat 'Cat' and 'cat' as the same value."},{type:`example`,id:`theory-sql-aggregation-ex3`,kind:`choice`,title:`Number of shops stamped`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE stamp(kid, shop);
-- INSERT INTO stamp VALUES(1,'bakery');
-- INSERT INTO stamp VALUES(1,'bakery');
-- INSERT INTO stamp VALUES(2,'florist');
-- INSERT INTO stamp VALUES(2,NULL);
SELECT COUNT(shop),
  COUNT(DISTINCT shop),
  COUNT(DISTINCT kid) FROM stamp;`,output:`COUNT(shop) | COUNT(DISTINCT shop) | COUNT(DISTINCT kid)
3 | 2 | 2
`,choices:[`(3, 3, 2)`,`(3, 2, 4)`,`(3, 2, 2)`,`(4, 3, 2)`],answer:`(3, 2, 2)`,feedback:{"(4, 3, 2)":`Did you think COUNT(shop) and COUNT(DISTINCT shop) count NULL as a value too?`,"(3, 3, 2)":`Did you think COUNT(DISTINCT shop) counts NULL as one more distinct value?`,"(3, 2, 4)":`Did you think COUNT(DISTINCT kid) counts rows rather than different kids?`},explanation:`The shop values are bakery, bakery, florist and NULL, so COUNT(shop) skips NULL and gives 3, and there are two different values, bakery and florist. Kid has two values, 1 and 2, so COUNT(DISTINCT kid) is 2.`,card:`distinct`},{type:`explain`,id:`case-count`,title:`Counting matching rows with CASE`,body:"CASE makes a value for each row, and an aggregate function gathers those values. `SUM(CASE WHEN condition THEN 1 ELSE 0 END)` gives 1 to matching rows and 0 to the rest, then adds them to count the matches; in SQLite a comparison is itself 1 or 0, so `SUM(m >= 20)` does the same. COUNT counts non-NULL values, not true ones, so it counts 0 as well. Leave out ELSE and non-matching rows become NULL, which drops them from COUNT, SUM and AVG alike.",code:`-- Full input data (SQLite)
-- CREATE TABLE plays(id, m);
-- INSERT INTO plays VALUES(1,10);
-- INSERT INTO plays VALUES(2,40);
-- INSERT INTO plays VALUES(3,20);
SELECT SUM(m >= 20) AS a,
  COUNT(m >= 20) AS b,
  COUNT(CASE WHEN m >= 20
    THEN 1 END) AS c
FROM plays;`,trace:["`m >= 20` → 0, 1, 1 per row. `CASE WHEN m >= 20 THEN 1 ELSE 0 END` is also 0, 1, 1","`SUM(m >= 20)` → only the 1s add up, giving the number of matches **2**","`COUNT(m >= 20)` → 0 is a non-NULL value too, so it is counted → **3**","`COUNT(CASE WHEN m >= 20 THEN 1 END)` → no ELSE, so the first row is NULL and only the two 1s are counted → **2**"],output:`a | b | c
2 | 3 | 2
`,mistake:"Thinking COUNT only counts rows where the condition is true. `COUNT(m >= 20)` or `COUNT(CASE … ELSE 0 END)` counts the 0s too and gives the total row count.",in_code:"In AI-made report queries you often see counts per condition side by side in one SELECT, like `SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END) AS done_count`."},{type:`example`,id:`theory-sql-aggregation-ex4`,kind:`choice`,title:`Workouts over 30 minutes`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE laps(id, m);
-- INSERT INTO laps VALUES(1,45);
-- INSERT INTO laps VALUES(2,20);
-- INSERT INTO laps VALUES(3,35);
-- INSERT INTO laps VALUES(4,10);
SELECT COUNT(CASE WHEN m > 30
  THEN 'Y' ELSE 'N' END) AS a,
  SUM(CASE WHEN m > 30
  THEN 1 END) AS b FROM laps;`,output:`a | b
4 | 2
`,choices:[`(4, 4)`,`(4, NULL)`,`(4, 2)`,`(2, 2)`],answer:`(4, 2)`,feedback:{"(2, 2)":`Did you think COUNT only counts rows that became 'Y'?`,"(4, 4)":`Did you think a CASE without ELSE still gives 1 to rows that do not match?`,"(4, NULL)":`Did you think that once a CASE without ELSE makes a NULL, the whole SUM becomes NULL?`},explanation:`The first CASE makes 'Y' or 'N' for each row with no NULL, so COUNT counts all four rows: 4. The second CASE has no ELSE, so only the two rows over 30 minutes are 1 and the rest are NULL; SUM skips NULL and gives 1 + 1 = 2.`,card:`case-count`},{type:`explain`,id:`division`,title:`Integer division and ROUND`,body:"In SQLite, dividing an integer by an integer drops the decimal part, so `7 / 2` is 3. If either side is a decimal the result is a decimal, so multiplying by `1.0 *` before dividing gives 3.5, but multiplying after dividing cannot bring back the decimal that was already dropped. `ROUND(value, digits)` rounds to that many decimal places. COUNT and SUM of an integer column are integers too, so you meet this rule often when computing ratios.",code:`-- Full input data (SQLite)
-- CREATE TABLE shots(goal);
-- INSERT INTO shots VALUES(1),(1);
-- INSERT INTO shots VALUES(0);
SELECT 7 / 2, 7 / 2 * 1.0,
  1.0 * 7 / 2, ROUND(2.0 / 3, 2);
SELECT SUM(goal) * 100 / COUNT(*)
FROM shots;`,trace:["`-- INSERT INTO shots VALUES(1),(1);` → each pair of parentheses is one row, so this adds two rows with goal 1 at once","`7 / 2` → both are integers, so the decimal is dropped → **3**","`7 / 2 * 1.0` → it becomes 3 first and is then multiplied → **3.0**. The dropped 0.5 does not come back","`1.0 * 7 / 2` → 7.0 becomes a decimal first → **3.5**. `ROUND(2.0 / 3, 2)` → **0.67**","`SUM(goal) * 100 / COUNT(*)` → 200 / 3 as integer division → **66**"],output:`7 / 2 | 7 / 2 * 1.0 | 1.0 * 7 / 2 | ROUND(2.0 / 3, 2)
3 | 3.0 | 3.5 | 0.67

SUM(goal) * 100 / COUNT(*)
66
`,mistake:`Thinking multiplying the result by 1.0 revives the decimal. Do the multiplication that makes it a decimal before dividing.`,in_code:"In AI-written ratio calculations you often see the value turned into a decimal before dividing, as in `100.0 * SUM(x) / COUNT(*)` or `CAST(SUM(x) AS REAL) / COUNT(*)`. `CAST(value AS REAL)` turns a value into a decimal."},{type:`example`,id:`theory-sql-aggregation-ex5`,kind:`choice`,title:`Two ways to get the yes ratio`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE polls(yes, total);
-- INSERT INTO polls VALUES(3,7);
SELECT yes / total * 100,
  100 * yes / total FROM polls;`,output:`yes / total * 100 | 100 * yes / total
0 | 42
`,choices:[`(0, 43)`,`(0, 42)`,`(42, 42)`,`(0, 0)`],answer:`(0, 42)`,feedback:{"(42, 42)":`Did you think swapping the order of multiplication and division gives the same result?`,"(0, 0)":`Did you think the expression that multiplies by 100 first still ends in integer division and becomes 0?`,"(0, 43)":`Did you think integer division rounds instead of dropping the decimal part?`},explanation:`Working left to right, yes / total = 3 / 7 is integer division and gives 0, and multiplying by 100 is still 0. Making 100 * yes = 300 first and then dividing by 7 drops the decimal of 42.85… and gives 42.`,card:`division`},{type:`explain`,id:`group-by`,title:`Grouping and aggregating with GROUP BY`,body:"`GROUP BY column` gathers rows with the same value in that column into one bundle (a group) and makes one result row per group. The aggregate functions in SELECT are then computed per group, not over the whole table. So if there are no rows to group, there are no groups, and unlike without GROUP BY, no result row comes out at all. SELECT usually lists the grouped column together with the aggregate results, and when group order matters, sort with ORDER BY.",code:`-- Full input data (SQLite)
-- CREATE TABLE buy(day, won);
-- INSERT INTO buy VALUES('Mon',500);
-- INSERT INTO buy VALUES('Tue',300);
-- INSERT INTO buy VALUES('Mon',200);
SELECT day, COUNT(*) AS n,
  SUM(won) AS total FROM buy
GROUP BY day ORDER BY day;`,trace:["`GROUP BY day` → makes a Mon group (500, 200) and a Tue group (300)","`COUNT(*) AS n, SUM(won) AS total` → counts and adds per group: Mon is **2, 700** and Tue is **1, 300**",`The three-row table shrinks to two rows, one per group`],output:`day | n | total
Mon | 2 | 700
Tue | 1 | 300
`,mistake:`Thinking the original rows stay after GROUP BY. Each group becomes one result row.`,in_code:"The shape you see most in AI-written aggregation code is `GROUP BY date` for daily totals. If SELECT lists an ungrouped column without aggregating it, SQLite shows the value from any row in the group, so be careful."},{type:`explain`,id:`having`,title:`WHERE before grouping, HAVING after`,body:"WHERE filters rows one by one before grouping, and `HAVING condition` filters groups by their aggregate results after grouping. So a condition on an aggregated value, like `SUM(qty) >= 6`, goes in HAVING. The writing order is `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`, and ORDER BY can use aggregate results too.",code:`-- Full input data (SQLite)
-- CREATE TABLE buy(day, qty, ok);
-- INSERT INTO buy VALUES('Mon',5,1);
-- INSERT INTO buy VALUES('Tue',3,1);
-- INSERT INTO buy VALUES('Mon',2,0);
-- INSERT INTO buy VALUES('Tue',4,1);
-- INSERT INTO buy VALUES('Wed',6,1);
SELECT day, SUM(qty) FROM buy
WHERE ok = 1 GROUP BY day
HAVING SUM(qty) >= 6
ORDER BY SUM(qty) DESC;`,trace:["`WHERE ok = 1` → before grouping, drops the one canceled row (ok is 0): Monday's qty 2","`GROUP BY day` → groups the remaining rows: Mon 5, Tue 7, Wed 6","`HAVING SUM(qty) >= 6` → only Tue and Wed stay. Without WHERE, Mon would be 7 and stay too","`ORDER BY SUM(qty) DESC` → largest total first → **Tue | 7**, **Wed | 6**"],output:`day | SUM(qty)
Tue | 7
Wed | 6
`,mistake:"Putting an aggregate condition in WHERE. `WHERE SUM(qty) >= 6` runs before grouping, when there is no total yet, so you get an error starting with `misuse of aggregate`.",in_code:"In code that hunts for duplicate data you often see lines that pick values appearing more than once, like `GROUP BY email HAVING COUNT(*) > 1`."},{type:`example`,id:`theory-sql-aggregation-ex6`,kind:`choice`,title:`Bike rides by distance`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE rides(kid, km);
-- INSERT INTO rides VALUES('Min',3);
-- INSERT INTO rides VALUES('Min',9);
-- INSERT INTO rides VALUES('Jun',4);
-- INSERT INTO rides VALUES('Jun',5);
-- INSERT INTO rides VALUES('Yun',8);
SELECT kid FROM rides
WHERE km > 3 GROUP BY kid
HAVING COUNT(*) >= 2 ORDER BY kid;`,output:`kid
Jun
`,choices:[`['Jun']`,`['Jun', 'Min']`,`['Jun', 'Min', 'Yun']`,`['Jun', 'Jun']`],answer:`['Jun']`,feedback:{"['Jun', 'Min']":`Did you think COUNT(*) in HAVING counts the rows from before WHERE filtered them?`,"['Jun', 'Min', 'Yun']":`Did you think HAVING COUNT(*) >= 2 looks at the total remaining rows instead of each group?`,"['Jun', 'Jun']":`Did you think the rows inside a group stay separate after GROUP BY?`},explanation:`WHERE km > 3 first drops Min's 3 km ride, leaving Min 1, Jun 2 and Yun 1. After grouping, HAVING keeps only groups with two or more rides, so it is ['Jun'].`,card:`having`},{type:`explain`,id:`agg-limit`,title:`LIMIT applies after aggregation`,body:"ORDER BY and LIMIT apply to the result rows after aggregation is done. A SELECT with aggregates but no GROUP BY returns one row, so adding `ORDER BY coin DESC LIMIT 2` still adds up every row rather than the top two, and SQLite runs it without error even when sorting by a column that is not aggregated. To aggregate only a few rows, sort and cut them first inside a `WITH` from lesson 1, then aggregate outside. The same goes for aggregating an aggregate: nesting aggregate functions like `MAX(SUM(coin))` makes SQLite raise an error starting with `misuse of aggregate`, so build the totals with GROUP BY inside WITH first and use MAX outside.",code:`-- Full input data (SQLite)
-- CREATE TABLE jar(id, coin);
-- INSERT INTO jar VALUES(1,5);
-- INSERT INTO jar VALUES(2,9);
-- INSERT INTO jar VALUES(3,2);
-- INSERT INTO jar VALUES(4,7);
SELECT SUM(coin) FROM jar
ORDER BY coin DESC LIMIT 2;
WITH big AS (SELECT coin FROM jar
  ORDER BY coin DESC LIMIT 2)
SELECT SUM(coin) FROM big;`,trace:["`SELECT SUM(coin) FROM jar` → first adds all four rows into one row → 5 + 9 + 2 + 7 = 23","`ORDER BY coin DESC LIMIT 2;` → sorting and cutting apply to that single result row, so nothing is left out → **23**","`WITH big AS (… ORDER BY coin DESC LIMIT 2)` → before aggregating, picks only the two largest rows (9, 7) and calls them big","`SELECT SUM(coin) FROM big;` → adds only the two chosen rows → **16**"],output:`SUM(coin)
23

SUM(coin)
16
`,mistake:"Thinking `LIMIT 2` cuts the rows going into SUM down to two. LIMIT applies to the finished aggregate result, so to add only chosen rows, cut them first inside WITH.",in_code:"In code like 'average of the last five orders', if `AVG(price)` is just followed by `ORDER BY day DESC LIMIT 5`, you get the overall average. Correct code usually picks the five rows first inside WITH."},{type:`example`,id:`theory-sql-aggregation-ex7`,kind:`choice`,title:`Total of the two shortest walks`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE walk(day, km);
-- INSERT INTO walk VALUES(1,5);
-- INSERT INTO walk VALUES(2,2);
-- INSERT INTO walk VALUES(3,8);
-- INSERT INTO walk VALUES(4,3);
SELECT COUNT(*), SUM(km) FROM walk
ORDER BY km LIMIT 2;`,output:`COUNT(*) | SUM(km)
4 | 18
`,choices:[`(4, 18)`,`(2, 5)`,`(4, 5)`,`(2, 7)`],answer:`(4, 18)`,feedback:{"(2, 5)":`Did you think LIMIT 2 keeps the two smallest rows before COUNT and SUM are computed?`,"(4, 5)":`Did you think COUNT(*) counts every row but SUM adds only the two rows LIMIT kept?`,"(2, 7)":`Did you think it keeps the first two rows in insert order, ignoring ORDER BY, and then aggregates?`},explanation:`This SELECT has only aggregates, so the four rows shrink into one row first: COUNT(*) is 4 and SUM(km) is 5 + 2 + 8 + 3 = 18. ORDER BY and LIMIT 2 apply to that single result row, so nothing is left out.`,card:`agg-limit`},{type:`explain`,id:`left-count`,title:`Unmatched rows and COUNT`,body:"`FROM left LEFT JOIN right ON condition` attaches to each left row the right rows that meet the condition (joining tables is covered in detail in the next lesson). A left row stays even with no matching right row, and its right columns are filled with NULL. That NULL row is still a row, so the group's `COUNT(*)` is 1, but `COUNT(right.column)` skips NULL and gives 0. In `kids k`, k is a nickname for the table (AS left out), and adding up 1/0 values like `b.kid IS NOT NULL` with SUM also counts matches.",code:`-- Full input data (SQLite)
-- CREATE TABLE kids(id, name);
-- INSERT INTO kids VALUES(1,'Min');
-- INSERT INTO kids VALUES(2,'Jun');
-- CREATE TABLE books(kid, title);
-- INSERT INTO books VALUES(1,'Sun');
-- INSERT INTO books VALUES(1,'Moon');
SELECT k.name, b.title FROM kids k
LEFT JOIN books b ON b.kid = k.id
ORDER BY k.id, b.title;
SELECT k.name, COUNT(*) AS n,
  COUNT(b.title) AS m FROM kids k
LEFT JOIN books b ON b.kid = k.id
GROUP BY k.id ORDER BY k.id;`,trace:["`LEFT JOIN books b ON b.kid = k.id` → Min joins two books and becomes two rows",`Jun has no matching book but stays because it is a left row, with title NULL → **Jun | NULL**`,"`COUNT(*)` after `GROUP BY k.id` → Jun's group still has one row → **1**","`COUNT(b.title)` → does not count NULL, so Jun is **0** and Min is **2**"],output:`name | title
Min | Moon
Min | Sun
Jun | NULL

name | n | m
Min | 2 | 2
Jun | 1 | 0
`,mistake:`Thinking an unmatched row's COUNT(*) is 0. A row filled with NULL is still a row, so it is 1. To count matches, count a column of the right table that always has a value.`,in_code:"In an aggregate that must show members with zero posts too, like 'posts per member', `COUNT(*)` shows 1 for members with no posts. You need to count a right-table column, like `COUNT(p.id)`."},{type:`explain`,id:`running`,title:`A running total that keeps every row`,body:"Adding `OVER (…)` after an aggregate function computes a value for each row instead of shrinking the rows into one (this is called a window function). `SUM(column) OVER (ORDER BY key ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` lines the rows up by key and adds from the first row to the current row, making a running total. The ORDER BY inside OVER only sets the calculation order; the display order is set by the ORDER BY at the very end. Window functions come up again in a later lesson.",code:`-- Full input data (SQLite)
-- CREATE TABLE saves(week, won);
-- INSERT INTO saves VALUES(2,300);
-- INSERT INTO saves VALUES(1,500);
-- INSERT INTO saves VALUES(3,200);
SELECT week, SUM(won) OVER (
  ORDER BY week ROWS BETWEEN
  UNBOUNDED PRECEDING AND
  CURRENT ROW) AS total
FROM saves ORDER BY week;
SELECT SUM(won) FROM saves;`,trace:["`OVER (ORDER BY week …)` → lines rows up in week order, not insert order (weeks 2, 1, 3)","`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` → adds from the first row to the current one → **500, 800, 1000**","`FROM saves ORDER BY week;` → all three rows stay and show in week order","`SELECT SUM(won) FROM saves;` → without OVER, everything shrinks into one row → **1000**"],output:`week | total
1 | 500
2 | 800
3 | 1000

SUM(won)
1000
`,mistake:`Thinking SUM with OVER also shrinks the result into one row. A window function keeps every original row and attaches a value to each.`,in_code:"In AI-written sales reports you often see `SUM(amount) OVER (ORDER BY date)` attaching a running total per date. Leaving out the ROWS part changes the result when one date has several rows, which the window function lesson covers."},{type:`summary`,points:["Aggregate functions shrink many rows into one value. `COUNT(*)` counts rows, while `COUNT(column)`, SUM, AVG, MIN and MAX skip NULL and work on each column separately.","With no rows, COUNT is 0 and SUM and MAX are NULL. If you need 0, convert on the outside, as in `COALESCE(SUM(x), 0)`.","`DISTINCT` removes duplicates of the value in the parentheses, and `COLLATE NOCASE` ignores English case. COUNT counts 0 too and skips only NULL.","Integer divided by integer drops the decimal. Multiply by `1.0 *` before dividing and set the digits with `ROUND`.","`GROUP BY` makes one row per group; WHERE filters before grouping and HAVING after. An unmatched LEFT JOIN row gives `COUNT(*)` 1 and `COUNT(right.column)` 0.","In a SELECT with aggregates but no GROUP BY, ORDER BY and LIMIT apply to the single finished row. To aggregate only a few rows or aggregate an aggregate (`MAX(SUM(x))` is an error), build it first with WITH.","`SUM(…) OVER (ORDER BY …)` attaches a running total while keeping the rows."]}],covers:{"sql-count-01":[`agg-null`],"sql-having-01":[`having`,`group-by`],"sql-having-02":[`having`,`distinct`,`group-by`],"sql-count-02":[`case-count`],"sql-empty-sum-20261018":[`empty`],"sql-null-count-20261018":[`empty`,`agg-null`],"sql-refund-average-20261018":[`agg-null`],"sql-distinct-sum-20261018":[`distinct`,`agg-null`],"sql-division-rate-20261020":[`division`],"sql-running-window-20261023":[`running`],"sql-distinct-nocase-20261025":[`distinct`],"sql-agg-transfer-02":[`having`,`group-by`],"sql-conditional-average-20261019":[`case-count`,`agg-null`,`division`],"sql-unique-visitors-20261020":[`distinct`,`agg-null`],"sql-case-counts-20261021":[`case-count`],"sql-group-clauses-form-01":[`having`],"sql-outer-count-form-01":[`left-count`,`case-count`],"sql-minmax-01":[`agg-null`],"sql-agg-01":[`agg-null`,`division`,`group-by`],"sql-agg-02":[`group-by`,`empty`],"sql-agg-03":[`group-by`,`having`],"sql-agg-04":[`group-by`,`having`,`agg-null`],"sql-agg-05":[`agg-limit`,`empty`],"sql-agg-06":[`agg-limit`,`having`,`group-by`],"sql-agg-07":[`group-by`,`empty`,`agg-null`],"sql-agg-08":[`agg-limit`,`group-by`,`agg-null`],"sql-agg-09":[`case-count`,`distinct`,`agg-null`]}},{id:`theory-sql-joins`,version:3,concept_id:`sql-joins`,title:`Joining tables`,minutes:16,level:`중급`,steps:[{type:`explain`,id:`pairs`,title:`Linking rows of two tables with JOIN`,body:"Listing tables with a comma, as in `FROM a, b`, pairs every row of a with every row of b, giving (rows of a) × (rows of b) results (a CROSS JOIN). `FROM a JOIN b ON condition` keeps only the pairs where the ON condition is true (also called an INNER JOIN). So rows with no match disappear, and a row with several matches becomes that many rows. Put a nickname after a table, as in `kids k`, and write 'nickname.column' like `k.id` to say which table a column comes from.",code:`-- Full input data (SQLite)
-- CREATE TABLE kids(id, name);
-- INSERT INTO kids VALUES(1,'Min');
-- INSERT INTO kids VALUES(2,'Jun');
-- INSERT INTO kids VALUES(3,'Yun');
-- CREATE TABLE books(kid, title);
-- INSERT INTO books VALUES(1,'Sun');
-- INSERT INTO books VALUES(1,'Moon');
-- INSERT INTO books VALUES(2,'Star');
SELECT COUNT(*) FROM kids, books;
SELECT k.name, b.title FROM kids k
JOIN books b ON b.kid = k.id
ORDER BY k.id, b.title;`,trace:["`FROM kids, books` → 3 kids × 3 books, every pair with no condition → **9**","`JOIN books b ON b.kid = k.id` → of the 9 pairs, keeps only those where b.kid equals k.id",`Min pairs with two books, so two rows, and Jun gets one → **Min | Moon**, **Min | Sun**, **Jun | Star**`,`Yun has no matching book and disappears from the result`],output:`COUNT(*)
9

name | title
Min | Moon
Min | Sun
Jun | Star
`,mistake:`Thinking a JOIN result has as many rows as the left table. Several matches add rows, and no match removes the row.`,in_code:"AI-written queries often give each table a one-letter nickname, as in `FROM posts p JOIN users u ON u.id = p.user_id`. Forget ON and join with a comma, and every pair appears without any error, multiplying the rows."},{type:`example`,id:`theory-sql-joins-ex1`,kind:`choice`,title:`Toys and cats`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE cats(id, name);
-- INSERT INTO cats VALUES(1,'Puff');
-- INSERT INTO cats VALUES(2,'Coco');
-- INSERT INTO cats VALUES(3,'Tofu');
-- CREATE TABLE toys(cat, toy);
-- INSERT INTO toys VALUES(2,'ball');
-- INSERT INTO toys VALUES(2,'string');
-- INSERT INTO toys VALUES(1,'mouse');
SELECT c.name FROM cats c
JOIN toys t ON t.cat = c.id
ORDER BY c.name;`,output:`name
Coco
Coco
Puff
`,choices:[`['Coco', 'Puff']`,`['Coco', 'Coco', 'Puff', 'Tofu']`,`['Coco', 'Puff', 'Tofu']`,`['Coco', 'Coco', 'Puff']`],answer:`['Coco', 'Coco', 'Puff']`,feedback:{"['Coco', 'Puff']":`Did you think a left row appears only once even with several matches?`,"['Coco', 'Coco', 'Puff', 'Tofu']":`Did you think JOIN also keeps cats with no match in the result?`,"['Coco', 'Puff', 'Tofu']":`Did you think JOIN shows each row of the cats table once, unchanged?`},explanation:`JOIN keeps only the pairs that meet the ON condition. Coco (id 2) pairs with two toys, so two rows, Puff (id 1) gets one row, and Tofu, with no toys, disappears.`,card:`pairs`},{type:`explain`,id:`left`,title:`LEFT JOIN keeps every left row`,body:"`LEFT JOIN` keeps every row of the left table. If there is a match it attaches it like JOIN, and several matches add that many rows, but with no match it makes one row with all the right columns filled with NULL. So filtering with `WHERE right.key IS NULL` after the join leaves only the left rows that had no match.",code:`-- Full input data (SQLite)
-- CREATE TABLE kids(id);
-- INSERT INTO kids VALUES(1),(2);
-- INSERT INTO kids VALUES(3);
-- CREATE TABLE books(kid, title);
-- INSERT INTO books VALUES(1,'Sun');
-- INSERT INTO books VALUES(1,'Moon');
-- INSERT INTO books VALUES(3,'Star');
SELECT k.id, b.title FROM kids k
LEFT JOIN books b ON b.kid = k.id
ORDER BY k.id, b.title;
SELECT k.id FROM kids k
LEFT JOIN books b ON b.kid = k.id
WHERE b.kid IS NULL;`,trace:["`LEFT JOIN books b ON b.kid = k.id` → id 1 joins two books, so two rows, and id 3 gets one row",`Id 2 has no match but stays because it is a left row, with title NULL → **2 | NULL**`,"`WHERE b.kid IS NULL` → after the join, only rows whose right side is NULL → **[2]**"],output:`id | title
1 | Moon
1 | Sun
2 | NULL
3 | Star

id
2
`,mistake:`Checking any right column with IS NULL to find unmatched rows. If you pick a column that can be empty even with a match, matched rows sneak in. Use a column that always has a value when there is a match, like the join key.`,in_code:"Code that finds unmatched rows, like 'members who never logged in', often takes the shape `LEFT JOIN … WHERE right.id IS NULL`. It is another way to get the same result as NOT EXISTS from lesson 1."},{type:`explain`,id:`full`,title:`FULL OUTER JOIN keeps both sides`,body:"`FULL OUTER JOIN` keeps every row of both tables. Matching rows join into one, an unmatched left row gets NULL in the right columns, and an unmatched right row gets NULL in the left columns. `RIGHT JOIN` is LEFT JOIN reversed and keeps every row of the right table; both joins are available from SQLite 3.39 (2022).",code:`-- Full input data (SQLite)
-- CREATE TABLE jan(no);
-- INSERT INTO jan VALUES(1),(2);
-- INSERT INTO jan VALUES(3);
-- CREATE TABLE feb(no);
-- INSERT INTO feb VALUES(2),(5);
SELECT j.no AS j, f.no AS f
FROM jan j FULL OUTER JOIN feb f
ON f.no = j.no
ORDER BY COALESCE(j.no, f.no);`,trace:["`FULL OUTER JOIN feb f ON f.no = j.no` → 2 is on both sides, so it joins into one row → **2 | 2**",`1 and 3, only in jan, stay with f as NULL, and 5, only in feb, stays with j as NULL, for four rows in all`,"`ORDER BY COALESCE(j.no, f.no)` → sorts by whichever number is not empty, giving the order 1, 2, 3, 5"],output:`j | f
1 | NULL
2 | 2
3 | NULL
NULL | 5
`,mistake:`Thinking a FULL OUTER JOIN has as many rows as the two tables added together. Matching rows merge into one, so it is 4 rows, not 3 + 2 = 5.`,in_code:"In code that compares two lists to find items on only one side, you see `FULL OUTER JOIN` followed by `WHERE a.id IS NULL OR b.id IS NULL`."},{type:`explain`,id:`on-where`,title:`Put the condition in ON or in WHERE?`,body:"The ON condition of a LEFT JOIN decides 'which right rows count as a match'. With `ON b.kid = k.id AND b.done = 1`, a book with done 0 is not a match, so a left row with no finished book still stays, with NULL in the right columns. WHERE filters the result after the join, so `WHERE b.done = 1` on a right column also deletes the NULL rows and turns the LEFT JOIN into a plain JOIN. To keep every left row, put conditions on the right table in ON.",code:`-- Full input data (SQLite)
-- CREATE TABLE kids(id);
-- INSERT INTO kids VALUES(1),(2);
-- CREATE TABLE books(kid, done);
-- INSERT INTO books VALUES(1,1);
-- INSERT INTO books VALUES(1,0);
-- INSERT INTO books VALUES(2,0);
SELECT k.id, b.done FROM kids k
LEFT JOIN books b
ON b.kid = k.id AND b.done = 1;
SELECT k.id FROM kids k
LEFT JOIN books b ON b.kid = k.id
WHERE b.done = 1;`,trace:["`ON b.kid = k.id AND b.done = 1` → only finished books are matches. Id 1 joins that one book → **1 | 1**","Id 2 has a book but no finished one, so only the left row stays → **2 | NULL**. Adding `WHERE b.kid IS NULL` here would leave only id 2","`WHERE b.done = 1` → joins every book first, then filters. Id 2's row has done 0 and is deleted → **[1]**"],output:`id | done
1 | 1
2 | NULL

id
1
`,mistake:`Thinking every left row stays after adding WHERE because you used LEFT JOIN. A WHERE condition on a right column deletes the unmatched rows.`,in_code:`In code that must show students with zero too, like 'every student and the number of exams passed', the exam condition goes in ON. If a WHERE after a LEFT JOIN has a right-table condition, check that no rows went missing.`},{type:`example`,id:`theory-sql-joins-ex2`,kind:`choice`,title:`Attaching pass marks`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE kids(id);
-- INSERT INTO kids VALUES(1),(2);
-- INSERT INTO kids VALUES(3);
-- CREATE TABLE marks(kid, pass);
-- INSERT INTO marks VALUES(1,1);
-- INSERT INTO marks VALUES(2,0);
SELECT m.pass FROM kids k
LEFT JOIN marks m
ON m.kid = k.id AND m.pass = 1
ORDER BY k.id;`,output:`pass
1
NULL
NULL
`,choices:[`[1, 0, NULL]`,`[1, NULL]`,`[1, NULL, NULL]`,`[1]`],answer:`[1, NULL, NULL]`,feedback:{"[1]":`Did you think a condition in ON deletes left rows the way WHERE does?`,"[1, 0, NULL]":`Did you think m.pass = 1 in ON is ignored and matching kid alone makes a pair?`,"[1, NULL]":`Did you think only one of the two stays: the row that fails the match condition or the row with no match at all?`},explanation:`LEFT JOIN keeps all three kids. Id 1 pairs with a record whose pass is 1, giving 1; id 2 has a record that fails the ON condition and id 3 has no record, so both have pass NULL.`,card:`on-where`},{type:`explain`,id:`left-count`,title:`Counting matches after a LEFT JOIN`,body:"As in lesson 2, an unmatched row kept by LEFT JOIN is still a row, so the group's `COUNT(*)` is 1 while `COUNT(right.column)` skips NULL and gives 0. So `COUNT(*)` alone cannot tell a row with one match from a row with none. Judge whether there is a match with the COUNT of a right column, as in `COUNT(b.kid) = 0`. Aggregate results are values too, so you can compare them like this, put them in CASE or subtract them from each other.",code:`-- Full input data (SQLite)
-- CREATE TABLE kids(id);
-- INSERT INTO kids VALUES(1),(2);
-- INSERT INTO kids VALUES(3);
-- CREATE TABLE books(kid);
-- INSERT INTO books VALUES(1),(3);
-- INSERT INTO books VALUES(3);
SELECT k.id, COUNT(*) AS n,
  COUNT(b.kid) AS m,
  COUNT(b.kid) = 0 AS zero
FROM kids k LEFT JOIN books b
ON b.kid = k.id GROUP BY k.id
ORDER BY k.id;`,trace:["`LEFT JOIN … GROUP BY k.id` → groups the joined rows per kid. Id 2's group is one row with b.kid NULL","`COUNT(*) AS n` → ids 1 and 2 are both **1**, and id 3 is **2**","`COUNT(b.kid) AS m` → skips NULL and gives the real book counts **1, 0, 2**","`COUNT(b.kid) = 0 AS zero` → true only for id 2, which has no books → **0, 1, 0**"],output:`id | n | m | zero
1 | 1 | 1 | 0
2 | 1 | 0 | 1
3 | 2 | 2 | 0
`,mistake:"Deciding there is no match when `COUNT(*) = 1`. Id 1, with exactly one book, also has COUNT(*) 1, so you cannot tell them apart.",in_code:"Code that flags 'members with no activity' counts a right-table column that always has a value, as in `COUNT(a.id) = 0`. Judging by COUNT(*) gives the same value to a member with one activity and a member with none."},{type:`example`,id:`theory-sql-joins-ex3`,kind:`choice`,title:`Rows per club`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE clubs(id);
-- INSERT INTO clubs VALUES(1),(2);
-- INSERT INTO clubs VALUES(3);
-- CREATE TABLE joins(club);
-- INSERT INTO joins VALUES(1),(1);
-- INSERT INTO joins VALUES(3);
SELECT COUNT(*) FROM clubs c
LEFT JOIN joins j ON j.club = c.id
GROUP BY c.id ORDER BY c.id;`,output:`COUNT(*)
2
1
1
`,choices:[`[2, 1]`,`[1, 1, 1]`,`[2, 1, 1]`,`[2, 0, 1]`],answer:`[2, 1, 1]`,feedback:{"[2, 0, 1]":`Did you think club 2, which has no match, has COUNT(*) 0?`,"[2, 1]":`Did you think LEFT JOIN also drops clubs with no match from the result?`,"[1, 1, 1]":`Did you think COUNT(*) is always 1 when you group by club?`},explanation:`Club 1 joins two signup records, so two rows, and club 3 gets one row. Club 2, with no records, still stays as one row with NULL on the right, so its COUNT(*) is 1.`,card:`left-count`},{type:`explain`,id:`keys`,title:`Joining on several columns and USING`,body:"When numbers restart from 1 in each group, the number alone cannot tell you whether two rows are the same thing. Then compare several columns together, as in `ON a.x = b.x AND a.y = b.y`, and keep only the pairs where all are true. When the join columns have the same names on both sides, you can shorten it to `JOIN b USING (x, y)`, and those columns then appear only once in `SELECT *`. Joining with ON makes them appear twice in `SELECT *`, once from each side.",code:`-- Full input data (SQLite)
-- CREATE TABLE seats(room, no);
-- INSERT INTO seats VALUES('A',1);
-- INSERT INTO seats VALUES('B',1);
-- CREATE TABLE res(room, no, kid);
-- INSERT INTO res VALUES('A',1,7);
SELECT COUNT(*) FROM seats s
JOIN res r ON r.no = s.no;
SELECT * FROM seats
JOIN res USING (room, no);`,trace:["`ON r.no = s.no` → comparing only the number, seat 1 in both rooms A and B pairs with the one booking → **2**","`USING (room, no)` → only pairs with the same room and number stay, so only seat 1 in room A joins","`SELECT *` → room and no, joined with USING, appear once, followed by res's remaining column kid → **A | 1 | 7**"],output:`COUNT(*)
2

room | no | kid
A | 1 | 7
`,mistake:`Thinking rows are the same thing when one number column matches. If every room has a seat 1, joining on the number alone pairs seats from other rooms too and adds rows.`,in_code:"In tables that combine data from several branches, you often see code that joins on the group column and the number column together, as in `ON a.branch = b.branch AND a.code = b.code`."},{type:`explain`,id:`self`,title:`Joining a table to itself`,body:"When you list the same table twice, as in `FROM t x JOIN t y` (a self join), each nickname picks one row of that table to form a pair. With only an equal-value condition, you also get a row paired with itself, (1, 1), and the same pair in swapped order, (3, 1). Adding `x.id < y.id` keeps each pair of two different rows only once.",code:`-- Full input data (SQLite)
-- CREATE TABLE band(id, part);
-- INSERT INTO band VALUES(1,'drum');
-- INSERT INTO band VALUES(2,'bell');
-- INSERT INTO band VALUES(3,'drum');
-- INSERT INTO band VALUES(4,'drum');
SELECT COUNT(*) FROM band x
JOIN band y ON x.part = y.part;
SELECT x.id, y.id FROM band x
JOIN band y ON x.part = y.part
WHERE x.id < y.id
ORDER BY x.id, y.id;`,trace:["`FROM band x JOIN band y ON x.part = y.part` → the three drums make 3 × 3 = 9 pairs (each with itself included), and the bell makes 1 pair with itself → **10**","`WHERE x.id < y.id` → removes pairs with itself and swapped duplicates","`ORDER BY x.id, y.id` → three pairs: **(1, 3)**, **(1, 4)**, **(3, 4)**"],output:`COUNT(*)
10

id | id
1 | 3
1 | 4
3 | 4
`,mistake:`Thinking a row never pairs with itself in a self join. x and y pick rows independently, so (1, 1) is a pair, and (1, 3) and (3, 1) appear separately.`,in_code:"You see self joins in code that compares pairs of students in the same class or two bookings on the same day. Using `x.id <> y.id` makes each pair show up twice in swapped order."},{type:`explain`,id:`range`,title:`Joining by range: include the start, exclude the end`,body:"ON can use comparisons like `>=` and `<`, not just `=`, so you can join two tables by which range a value falls into. Ranges are usually written as `value >= start AND value < end`, including the start and excluding the end (a half-open range). Then even when one range's end equals the next range's start, a boundary value joins only the next range. `BETWEEN a AND b` means `>= a AND <= b` and includes both ends, so a boundary value joins both ranges.",code:`-- Full input data (SQLite)
-- CREATE TABLE fees(lo, hi, won);
-- INSERT INTO fees VALUES(0,8,0);
-- INSERT INTO fees VALUES(8,65,900);
-- CREATE TABLE kids(name, age);
-- INSERT INTO kids VALUES('Mia',5);
-- INSERT INTO kids VALUES('Noah',8);
SELECT k.name, f.won FROM kids k
JOIN fees f ON k.age >= f.lo
  AND k.age < f.hi ORDER BY k.name;
SELECT COUNT(*) FROM kids k
JOIN fees f ON k.age BETWEEN f.lo
  AND f.hi;`,trace:["`k.age >= f.lo AND k.age < f.hi` → Mia (age 5) falls in the range from 0 up to but not including 8 → **Mia | 0**",`For Noah (age 8), the first range's end 8 is excluded, so he falls in the range from 8 up to but not including 65 → **Noah | 900**`,"`BETWEEN f.lo AND f.hi` → includes both ends, so Noah joins both ranges → **3**"],output:`name | won
Mia | 0
Noah | 900

COUNT(*)
3
`,mistake:"Thinking BETWEEN excludes the end value. `BETWEEN a AND b` includes both a and b.",in_code:"You often see `ON x >= t.start AND x < t.end` in code that attaches tables of back-to-back ranges, like fee tables or grade tables."},{type:`example`,id:`theory-sql-joins-ex4`,kind:`choice`,title:`Attaching grades to scores`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE lvl(lo, hi, g);
-- INSERT INTO lvl VALUES(0,6,'low');
-- INSERT INTO lvl VALUES(6,8,'mid');
-- INSERT INTO lvl VALUES(8,11,'high');
-- CREATE TABLE pts(s);
-- INSERT INTO pts VALUES(8),(4);
-- INSERT INTO pts VALUES(9),(6);
SELECT l.g FROM pts p JOIN lvl l
ON p.s >= l.lo AND p.s < l.hi
ORDER BY p.s;`,output:`g
low
mid
high
high
`,choices:[`['low', 'low', 'mid', 'high']`,`['low', 'low', 'mid', 'mid', 'high', 'high']`,`['low', 'high']`,`['low', 'mid', 'high', 'high']`],answer:`['low', 'mid', 'high', 'high']`,feedback:{"['low', 'low', 'mid', 'high']":`Did you think p.s >= l.lo excludes the start and p.s < l.hi includes the end?`,"['low', 'low', 'mid', 'mid', 'high', 'high']":`Did you think both the start and end of a range are included, so boundary scores join two ranges?`,"['low', 'high']":`Did you think a score equal to a boundary falls into no range at all?`},explanation:`Each range includes its start and excludes its end, so 4 is low, 6 is mid (from 6 up to but not including 8), and 8 and 9 are high (from 8 up to but not including 11). The boundary scores 6 and 8 join only the next range.`,card:`range`},{type:`explain`,id:`fanout`,title:`Joins that multiply rows, and grouping first`,body:"When a row has several matches in a JOIN, its values repeat once per match. SUM over that result adds the same value several times and inflates the total, and joining two detail tables, like a fuel table with several fill-up rows per trip, multiplies the match counts and inflates it even more. So group a detail table into one row per key with GROUP BY inside `WITH` first, then join. `SUM(DISTINCT …)` is not a fix, because it also collapses different rows that happen to have the same value.",code:`-- Full input data (SQLite)
-- CREATE TABLE trips(id, km);
-- INSERT INTO trips VALUES(1,30);
-- CREATE TABLE fuel(trip, won);
-- INSERT INTO fuel VALUES(1,5);
-- INSERT INTO fuel VALUES(1,7);
SELECT t.km, f.won FROM trips t
JOIN fuel f ON f.trip = t.id;
WITH g AS (SELECT trip, SUM(won)
  AS w FROM fuel GROUP BY trip)
SELECT t.km, g.w FROM trips t
JOIN g ON g.trip = t.id;`,trace:["`JOIN fuel f ON f.trip = t.id` → pairs with two fill-up records, so km 30 repeats in two rows → **30 | 5**, **30 | 7**","Running `SUM(t.km)` on this result adds 30 twice and gives 60","`WITH g AS (… GROUP BY trip)` → first groups the fill-ups into one row per trip, so w is 12","`JOIN g ON g.trip = t.id` → only one match, so km does not repeat → **30 | 12**"],output:`km | won
30 | 5
30 | 7

km | w
30 | 12
`,mistake:"Fixing an inflated total with `SUM(DISTINCT t.km)`. If two different trips happen to have the same km, that also gets added only once, and the total is wrong.",in_code:`When code joins several detail tables at once, like orders, payments and shipping, and then runs SUM, first suspect an inflated total. Fixed code usually aggregates each table first with WITH.`},{type:`example`,id:`theory-sql-joins-ex5`,kind:`choice`,title:`Stops and trip distance`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE trips(id, km);
-- INSERT INTO trips VALUES(1,30);
-- INSERT INTO trips VALUES(2,20);
-- CREATE TABLE stops(trip);
-- INSERT INTO stops VALUES(1),(1);
-- INSERT INTO stops VALUES(1),(2);
SELECT SUM(t.km) FROM trips t
JOIN stops s ON s.trip = t.id;`,output:`SUM(t.km)
110
`,choices:[`50`,`200`,`90`,`110`],answer:`110`,feedback:{50:`Did you think a trip row's km is added only once even after the JOIN?`,200:`Did you think every trip's km repeats as many times as the total number of stops?`,90:`Did you think trip 2, with only one stop, is not added?`},explanation:`Trip 1 pairs with three stops, so km 30 appears in three rows, and trip 2 appears in one row. So SUM is 30 × 3 + 20 = 110, inflated above the real total distance of 50.`,card:`fanout`},{type:`summary`,points:["`FROM a, b` makes every pair, and `JOIN … ON` keeps only pairs where ON is true. Several matches add rows, and no match removes the row.","`LEFT JOIN` keeps every left row and `FULL OUTER JOIN` every row on both sides, filling the other side's columns with NULL when there is no match. `WHERE right.key IS NULL` keeps only unmatched rows.",`In a LEFT JOIN, put right-table conditions in ON to keep the left rows. Put them in WHERE and unmatched rows get deleted.`,"Count matches with `COUNT(right.column)`, not `COUNT(*)`. With no match, COUNT(*) is still 1.","When several columns decide whether rows are the same thing, put them all in ON with AND; `USING` shows same-named columns only once. A self join keeps each pair once with `x.id < y.id`, and ranges include the start and exclude the end.",`When one row joins several matches, SUM gets inflated. Group detail tables first in WITH, then join.`]}],covers:{"sql-join-01":[`left`,`pairs`],"sql-join-02":[`left`],"sql-fanout-20261017":[`fanout`,`pairs`],"sql-qualified-join-20261018":[`on-where`,`left`],"sql-using-columns-20261021":[`keys`],"sql-self-pairs-20261022":[`self`],"sql-full-coverage-20261024":[`full`],"sql-halfopen-periods-20261025":[`range`],"sql-join-foundation-01":[`pairs`],"sql-join-foundation-02":[`left`],"sql-join-transfer-02":[`left-count`],"sql-customer-totals-20261019":[`fanout`,`left`],"sql-composite-match-20261020":[`keys`],"sql-outer-filter-form-01":[`on-where`,`left-count`],"sql-cross-01":[`pairs`],"sql-join-04":[`fanout`,`left`,`left-count`,`pairs`],"sql-join-05":[`left`,`on-where`,`left-count`],"sql-join-06":[`full`,`left`],"sql-join-07":[`left`,`on-where`],"sql-join-08":[`full`,`left`],"sql-join-09":[`full`,`left`],"sql-join-10":[`self`],"sql-join-11":[`left`,`pairs`],"sql-join-12":[`self`,`pairs`],"sql-join-13":[`full`,`left`,`pairs`],"sql-join-14":[`range`,`left`,`left-count`]}},{id:`theory-sql-functions`,version:3,concept_id:`sql-functions`,title:`Text and date functions`,minutes:17,level:`중급`,steps:[{type:`explain`,id:`text-funcs`,title:`Tidying text: LENGTH · TRIM · UPPER`,body:"`LENGTH(text)` is the number of characters, spaces included. `TRIM` removes only leading and trailing spaces and keeps spaces in the middle, and `UPPER` and `LOWER` change only English letters to upper or lower case, leaving digits and symbols as they are. When functions are nested, as in `UPPER(TRIM(w))`, the innermost one runs first. Each expression in SELECT is computed on its own, so a TRIM in one expression does not affect another.",code:`-- Full input data (SQLite)
-- CREATE TABLE word(w);
-- INSERT INTO word VALUES('  sky ');
-- INSERT INTO word VALUES(' go up');
SELECT LENGTH(w), LENGTH(TRIM(w)),
  UPPER(TRIM(w)) FROM word;`,trace:["`LENGTH(w)` → the first row '  sky ' counts the two leading spaces and one trailing space too → **6**","`LENGTH(TRIM(w))` → the inner TRIM removes the leading and trailing spaces first, then it counts → **3**; the second row keeps its middle space → **5**","`UPPER(TRIM(w))` → removes the spaces, then makes it upper case → **SKY**, **GO UP**"],output:`LENGTH(w) | LENGTH(TRIM(w)) | UPPER(TRIM(w))
6 | 3 | SKY
6 | 5 | GO UP
`,mistake:"Thinking `LENGTH(w)` also drops spaces because the same SELECT has a TRIM. Each expression works on the original value separately, so `LENGTH(w)` counts the spaces.",in_code:"Before comparing values people typed in, you often see lines that even out spaces and case, like `WHERE LOWER(TRIM(email)) = LOWER(TRIM(?))` (`?` is where the program puts a value)."},{type:`example`,id:`theory-sql-functions-ex1`,kind:`choice`,title:`Matching a greeting`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE word(w);
-- INSERT INTO word VALUES(' Hi  ');
SELECT LOWER(TRIM(w)) = 'hi',
  LENGTH(w) FROM word;`,output:`LOWER(TRIM(w)) = 'hi' | LENGTH(w)
1 | 5
`,choices:[`('hi', 5)`,`(1, 5)`,`(0, 5)`,`(1, 2)`],answer:`(1, 5)`,feedback:{"(0, 5)":`Did you think the capital H or a space is still there after TRIM and LOWER, so it differs from 'hi'?`,"(1, 2)":`Did you think the TRIM in the same SELECT also applies to LENGTH(w)?`,"('hi', 5)":`Did you think LOWER(TRIM(w)) = 'hi' returns the text hi instead of the comparison result?`},explanation:`In LOWER(TRIM(w)), the inner TRIM removes the leading and trailing spaces to give 'Hi', and LOWER turns it into 'hi', so the comparison is true (1). LENGTH(w) is computed separately and counts the spaces in the original value: 5.`,card:`text-funcs`},{type:`explain`,id:`concat`,title:`Joining text with || and NULL`,body:"`a || b` joins two values together as text. Numbers turn into text and join too, but if either side is NULL, the whole result is NULL. It does not vanish like empty text, and there is no error. Calculations like `NULL + 1` also give NULL. To skip missing values while joining, first replace them with something else, as in `COALESCE(x, '')`.",code:`-- Full input data (SQLite)
-- CREATE TABLE tag(kind, no);
-- INSERT INTO tag VALUES('bread',7);
-- INSERT INTO tag VALUES('cake',NULL);
SELECT kind || '-' || no AS code,
  kind || '-' || COALESCE(no, 0)
  AS fixed FROM tag;`,trace:["`kind || '-' || no` → joins bread and 7 → **bread-7**. The number 7 joins as text too",`In the second row no is NULL, so the whole joined result is **NULL**. There is no error`,"`COALESCE(no, 0)` → turns NULL into 0 first, then joins → **cake-0**"],output:`code | fixed
bread-7 | bread-7
NULL | cake-0
`,mistake:"Thinking NULL disappears like empty text and the rest still joins. `'cake-' || NULL` is NULL, not 'cake-'.",in_code:"In AI-written report queries you often see possibly empty cells turned into empty text before joining, as in `COALESCE(nickname, '') || '#' || tag`. Oracle joins NULL as if it were empty text, and MySQL uses `CONCAT(a, b)` instead of `||`."},{type:`example`,id:`theory-sql-functions-ex2`,kind:`choice`,title:`Wrapping memos in brackets`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE note(id, memo);
-- INSERT INTO note VALUES(1,'hi');
-- INSERT INTO note VALUES(2,NULL);
-- INSERT INTO note VALUES(3,'');
SELECT '[' || memo || ']'
FROM note ORDER BY id;`,output:`'[' || memo || ']'
[hi]
NULL
[]
`,choices:[`['[hi]', '[]', '[]']`,`['[hi]', '[NULL]', '[]']`,`['[hi]', NULL, NULL]`,`['[hi]', NULL, '[]']`],answer:`['[hi]', NULL, '[]']`,feedback:{"['[hi]', '[]', '[]']":`Did you think NULL disappears like empty text and only the brackets get joined?`,"['[hi]', '[NULL]', '[]']":`Did you think NULL turns into the text 'NULL' and gets joined?`,"['[hi]', NULL, NULL]":`Did you think empty text '' also makes the joined result NULL, like NULL does?`},explanation:`Row 1 becomes '[hi]', and row 2's memo is NULL, so the whole joined result is NULL. Row 3's '' is not NULL but text of length 0, so only the brackets join, giving '[]'.`,card:`concat`},{type:`explain`,id:`text-number`,title:`Numbers stored as text`,body:"Numbers in a TEXT column are text, so comparing or sorting them goes character by character from the first one. That makes `'8' > '60'` true and `'300' > '60'` false. When SQLite compares a TEXT column with a number like 60, it turns the number into text, so the result is the same. To compare as numbers, convert with a calculation such as `CAST(qty AS INTEGER)` or `qty + 0`; when text is used in a calculation, only its leading numeric part is read.",code:`-- Full input data (SQLite)
-- CREATE TABLE box(name, qty TEXT);
-- INSERT INTO box VALUES('fig','8');
-- INSERT INTO box VALUES('pear','40');
-- INSERT INTO box VALUES('lime','300');
SELECT name FROM box WHERE qty > 60;
SELECT name FROM box
WHERE CAST(qty AS INTEGER) > 60;
SELECT '12kg' + 3;`,trace:["`WHERE qty > 60` → qty is TEXT, so 60 also becomes the text '60' for the comparison. '8' is true because 8 > 6, and '40' and '300' are false because their first characters 4 and 3 are less than 6 → **fig**","`CAST(qty AS INTEGER) > 60` → compared as numbers, only 300 is bigger → **lime**","`'12kg' + 3` → turning text into a number reads only the leading digits 12 → **15**"],output:`name
fig

name
lime

'12kg' + 3
15
`,mistake:`Thinking numbers in a TEXT column compare by size like numbers. Text compares from the first character, so '8' is bigger than '300'.`,in_code:"When you load a CSV file (a table file with cells split by commas), numbers are often stored as TEXT. That is why AI-written code converts with `CAST(price AS INTEGER)` or `price + 0` before comparing and sorting."},{type:`example`,id:`theory-sql-functions-ex3`,kind:`choice`,title:`Lining up by volume`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE lab(id, ml TEXT);
-- INSERT INTO lab VALUES(1,'90');
-- INSERT INTO lab VALUES(2,'120');
-- INSERT INTO lab VALUES(3,'7');
SELECT id FROM lab
ORDER BY ml DESC;`,output:`id
1
3
2
`,choices:[`[3, 1, 2]`,`[1, 3, 2]`,`[2, 1, 3]`,`[2, 3, 1]`],answer:`[1, 3, 2]`,feedback:{"[2, 1, 3]":`Did you think numbers in a TEXT column sort by numeric size?`,"[2, 3, 1]":`Did you think text still sorts smallest first even with DESC?`,"[3, 1, 2]":`Did you think it sorts by numeric size, smallest first at that?`},explanation:`ml is TEXT, so it compares from the first character. '90' (first character 9), '7' (7) and '120' (1) are bigger in that order, so largest first gives ids 1, 3, 2.`,card:`text-number`},{type:`explain`,id:`dates`,title:`Dates are text: julianday · date · strftime`,body:"SQLite has no separate date type, so dates are stored as 'YYYY-MM-DD' text like `'2025-02-27'`. `julianday(date)` turns a date into a number of days, so subtracting two julianday values gives the gap in days as a decimal. `date(date, '+4 days')` returns the date text with month and year changes worked out, and `strftime('%Y-%m', date)` takes out just the year and month. Using `date()` on a value with a time leaves only the date.",code:`-- Full input data (SQLite)
-- CREATE TABLE due(d);
-- INSERT INTO due VALUES('2025-02-27');
SELECT julianday('2025-03-02')
  - julianday(d) AS gap,
  date(d, '+4 days') AS later,
  strftime('%Y-%m', d) AS ym
FROM due;
SELECT date('2025-03-09 21:40');`,trace:["`julianday('2025-03-02') - julianday(d)` → the gap from February 27 to March 2 is **3.0** days (February 2025 has 28 days). It is not 4, which would count both days","`date(d, '+4 days')` → crosses into the next month → **2025-03-03**","`strftime('%Y-%m', d)` → takes out only the year and month → **2025-02**","`date('2025-03-09 21:40')` → drops the time and keeps only the date → **2025-03-09**"],output:`gap | later | ym
3.0 | 2025-03-03 | 2025-02

date('2025-03-09 21:40')
2025-03-09
`,mistake:"Thinking subtracting date texts directly gives the gap between dates. `'2025-03-02' - '2025-02-27'` subtracts the leading numbers 2025 from each other and gives 0. Get the gap with julianday.",in_code:"In AI-written SQLite code you often see `julianday('now') - julianday(created_at)` to find how many days have passed. Other databases use different functions such as `DATEDIFF`."},{type:`example`,id:`theory-sql-functions-ex4`,kind:`choice`,title:`Ten days later and until New Year`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE due(d);
-- INSERT INTO due VALUES('2024-12-25');
SELECT date(d, '+10 days'),
  julianday('2025-01-01')
  - julianday(d) AS gap FROM due;`,output:`date(d, '+10 days') | gap
2025-01-04 | 7.0
`,choices:[`('2025-01-04', 1)`,`('2025-01-05', 6.0)`,`('2025-01-04', 7.0)`,`('2024-12-35', 7.0)`],answer:`('2025-01-04', 7.0)`,feedback:{"('2024-12-35', 7.0)":`Did you think date just adds 10 to the day number without moving to the next month?`,"('2025-01-04', 1)":`Did you think that even after converting with julianday it subtracts the years, as when subtracting date texts directly?`,"('2025-01-05', 6.0)":`Did you think December has only 30 days?`},explanation:`December has 31 days, so ten days after December 25 is January 4. julianday turns dates into numbers of days, so the gap to January 1 is 7.0 days.`,card:`dates`},{type:`explain`,id:`date-shift`,title:`A day before and a month later: date modifiers`,body:"`date(date, '-1 day')` returns the day before, `'+1 month'` the date a month later and `'+1 year'` a year later, and the trailing s is optional. Day steps cross months and years exactly, so the day before 2026-03-01 is 2026-02-28. In SQLite, `'+1 month'` keeps the day and moves the month up by one, and if that day does not exist, it rolls the extra days over into the following month. So a month after 2026-01-31 is the nonexistent February 31, three days past February 28, which gives 2026-03-03.",code:`-- Full input data (SQLite)
-- CREATE TABLE plan(d);
-- INSERT INTO plan VALUES('2026-03-01');
-- INSERT INTO plan VALUES('2026-01-31');
SELECT d, date(d, '-1 day') AS a,
  date(d, '+1 month') AS b
FROM plan ORDER BY d DESC;`,trace:["`date(d, '-1 day') AS a` → the day before March 1 crosses the month → **2026-02-28**; for January 31 → **2026-01-30**","`date(d, '+1 month') AS b` → March 1 just moves the month up by one → **2026-04-01**","`FROM plan ORDER BY d DESC;` → shows the later date, March 1, first. January 31 → February 31 does not exist, so the three extra days past February 28 roll into the next month → **2026-03-03**"],output:`d | a | b
2026-03-01 | 2026-02-28 | 2026-04-01
2026-01-31 | 2026-01-30 | 2026-03-03
`,mistake:`Thinking a month later always lands inside the next month. A month after 2026-01-31 is 2026-03-03, not the last day of February.`,in_code:"When the last day of a month is needed, you often see `date(d, 'start of month', '+1 month', '-1 day')`. Modifiers apply left to right: move to the 1st of the month, go a month ahead, then subtract a day."},{type:`example`,id:`theory-sql-functions-ex6`,kind:`choice`,title:`Moving an end-of-month appointment`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE meet(d);
-- INSERT INTO meet VALUES('2026-03-31');
SELECT date(d, '-1 day'),
  date(d, '+1 month') FROM meet;`,output:`date(d, '-1 day') | date(d, '+1 month')
2026-03-30 | 2026-05-01
`,choices:[`('2026-03-30', '2026-05-01')`,`('2026-03-30', '2026-04-30')`,`('2026-03-30', '2026-04-31')`,`('2026-03-30', NULL)`],answer:`('2026-03-30', '2026-05-01')`,feedback:{"('2026-03-30', '2026-04-30')":`Did you think a nonexistent day gets moved to the last day of that month?`,"('2026-03-30', '2026-04-31')":`Did you think date only changes the month number and returns even a nonexistent date as is?`,"('2026-03-30', NULL)":`Did you think date returns NULL when the result would be a nonexistent date?`},explanation:`The day before is March 30. A month later moves the month up to April 31, but April has 30 days, so the one extra day rolls into the next month, giving 2026-05-01.`,card:`date-shift`},{type:`explain`,id:`strftime-text`,title:`strftime returns text`,body:"`strftime('%Y', d)` returns the year as text like `'2026'`, not a number, and `'%m'` returns two-digit text padded with 0, like `'03'`. When you compared a TEXT column with a number you typed, the number turned into text, but when you compare text returned by a function with a typed number like `2026`, neither side changes. SQLite treats text and numbers as different kinds that can never be equal, and considers a number always smaller than text, so `strftime('%Y', d) = 2026` is never true for any row and `strftime('%m', d) > 6` is true even in March. So compare with text, as in `= '2026'`, or convert to a number with `+ 0` before comparing with a number.",code:`-- Full input data (SQLite)
-- CREATE TABLE trip(id, d);
-- INSERT INTO trip VALUES(1,'2026-03-02');
-- INSERT INTO trip VALUES(2,'2025-08-15');
SELECT COUNT(*) FROM trip
WHERE strftime('%Y', d) = 2026;
SELECT COUNT(*) FROM trip
WHERE strftime('%Y', d) = '2026';
SELECT COUNT(*) FROM trip
WHERE strftime('%m', d) > 6;`,trace:["`WHERE strftime('%Y', d) = 2026` → the text '2026' and the number 2026 are not the same value, so both rows are false → **0**. There is no error","`WHERE strftime('%Y', d) = '2026'` → text compared with text, so only row 1 is true → **1**","`WHERE strftime('%m', d) > 6` → '03' and '08' are both text and always count as bigger than the number 6, so March is counted too → **2**. Converting with `strftime('%m', d) + 0 > 6` leaves only August"],output:`COUNT(*)
0

COUNT(*)
1

COUNT(*)
2
`,mistake:`Thinking the number 2026 turns into text, as it did when compared with a TEXT column. A value returned by a function is not a column, so 2026 stays a number, and in WHERE it quietly picks no rows without any error.`,in_code:"In AI-written monthly or yearly aggregation code, lines that quote the value as in `strftime('%Y', d) = '2026'` or convert with `CAST(strftime('%m', d) AS INTEGER)` are there to avoid this trap."},{type:`example`,id:`theory-sql-functions-ex7`,kind:`choice`,title:`Is it a May record?`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE memo(d);
-- INSERT INTO memo VALUES('2026-05-09');
SELECT strftime('%m', d) = 5 AS a,
  strftime('%m', d) = '05' AS b,
  strftime('%m', d) + 0 = 5 AS c
FROM memo;`,output:`a | b | c
0 | 1 | 1
`,choices:[`(0, 0, 1)`,`(0, 1, 0)`,`(0, 1, 1)`,`(1, 1, 1)`],answer:`(0, 1, 1)`,feedback:{"(1, 1, 1)":`Did you think the text '05' and the number 5 compare as the same value?`,"(0, 0, 1)":`Did you think '%m' returns '5' without padding it with 0?`,"(0, 1, 0)":`Did you think text stays text even after + 0, so it is not equal to the number 5?`},explanation:`strftime('%m', d) returns the 0-padded text '05'. The text '05' and the number 5 are not the same value, so a is 0, and b, compared with the same text '05', is 1. + 0 turns '05' into the number 5, so c is 1.`,card:`strftime-text`},{type:`explain`,id:`date-range`,title:`Filtering a date range`,body:"Date texts compare in text order, and because they are shaped 'YYYY-MM-DD', text order is date order. `BETWEEN a AND b` means `>= a AND <= b` and includes both ends. But `'2025-03-31 20:10'`, which has a time, starts with `'2025-03-31'` and is longer, so it is bigger. So for a month in a column that mixes in times, cut at less than the first day of the next month, as in `>= '2025-03-01' AND < '2025-04-01'`.",code:`-- Full input data (SQLite)
-- CREATE TABLE visit(at);
-- INSERT INTO visit VALUES('2025-03-01');
-- INSERT INTO visit VALUES('2025-03-31 20:10');
-- INSERT INTO visit VALUES('2025-04-01');
SELECT COUNT(*) FROM visit
WHERE at BETWEEN '2025-03-01'
  AND '2025-03-31';
SELECT COUNT(*) FROM visit
WHERE at >= '2025-03-01'
  AND at < '2025-04-01';`,trace:["`BETWEEN '2025-03-01' AND '2025-03-31'` → March 1 equals the start value, so it is in",`'2025-03-31 20:10' is longer text than the end value '2025-03-31', so it is bigger and drops out → **1**`,"`at >= '2025-03-01' AND at < '2025-04-01'` → everything up to the evening of March 31 is in and April 1 is out → **2**"],output:`COUNT(*)
1

COUNT(*)
2
`,mistake:`Thinking that ending BETWEEN on the last day of the month includes that whole day. Values with a time are bigger than the end value and drop out.`,in_code:"In AI-written monthly aggregation code you often see a cut at less than the first day of the next month, as in `WHERE created_at >= :start AND created_at < :next_month` (`:start` is where the program puts a value). Comparing with `strftime('%Y-%m', column) = '2025-03'` or `date(column)` gives the same result, but it computes a function for every row and is slow on large tables."},{type:`example`,id:`theory-sql-functions-ex5`,kind:`choice`,title:`Picking May records`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE log(id, at);
-- INSERT INTO log VALUES(1,'2025-05-01 00:00');
-- INSERT INTO log VALUES(2,'2025-05-31');
-- INSERT INTO log VALUES(3,'2025-05-31 08:00');
-- INSERT INTO log VALUES(4,'2025-06-01');
SELECT id FROM log
WHERE at BETWEEN '2025-05-01'
  AND '2025-05-31' ORDER BY id;`,output:`id
1
2
`,choices:[`[1, 2]`,`[1, 2, 3]`,`[2]`,`[1, 2, 3, 4]`],answer:`[1, 2]`,feedback:{"[1, 2, 3]":`Did you think 08:00 on May 31 is in because it is the same day as the end value '2025-05-31'?`,"[2]":`Did you think '2025-05-01 00:00', which has a time, is smaller than the start value '2025-05-01'?`,"[1, 2, 3, 4]":`Did you think BETWEEN includes the day after the end value?`},explanation:`'2025-05-01 00:00' starts with the start value and is longer, so it is bigger than the start value and is in, and '2025-05-31' equals the end value and is in. '2025-05-31 08:00' is bigger than the end value and drops out, and June 1 drops out too.`,card:`date-range`},{type:`explain`,id:`date-pad`,title:`Date text without 0 padding`,body:"Date text sorts in date order only when the month and day are padded to two digits, like `'2026-03-05'`. Drop the 0s as in `'2026-3-5'`, and comparing text from the front puts the character 3 after `'2026-'` above the 1 in `'2026-10-01'`, so March sorts after October. SQLite's date functions cannot read this shape as a date either, so `date('2026-3-5')` is NULL. That is why dates are always stored 0-padded as 'YYYY-MM-DD'.",code:`-- Full input data (SQLite)
-- CREATE TABLE diary(id, d);
-- INSERT INTO diary VALUES(1,'2026-3-5');
-- INSERT INTO diary VALUES(2,'2026-10-01');
-- INSERT INTO diary VALUES(3,'2026-03-20');
SELECT id FROM diary ORDER BY d;
SELECT date(d) FROM diary
ORDER BY id;`,trace:["`ORDER BY d` → sorts in text order. Of the padded '2026-03-20' and '2026-10-01', March comes first",`In '2026-3-5', the character 3 after '2026-' is bigger than 1, so it goes after October → **3, 2, 1**`,"`SELECT date(d) FROM diary ORDER BY id;` → row 1, not padded, cannot be read as a date → **NULL**; the others stay as dates"],output:`id
3
2
1

date(d)
NULL
2026-10-01
2026-03-20
`,mistake:`Thinking '2026-3-5' is a date too and will sort in date order. When dates are stored as text, like d in this table, SQLite compares them in text order, so dropping the 0s breaks the order and date functions return NULL.`,in_code:"When you load dates people typed by hand, values like `'2026-3-5'` creep in and quietly break date-range conditions and sorting. That is why AI-written cleanup code first rewrites dates as 'YYYY-MM-DD' and saves them again."},{type:`example`,id:`theory-sql-functions-ex8`,kind:`choice`,title:`Latest delivery date`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE ship(id, d);
-- INSERT INTO ship VALUES(1,'2026-12-01');
-- INSERT INTO ship VALUES(2,'2026-9-3');
-- INSERT INTO ship VALUES(3,'2026-11-20');
SELECT MAX(d), COUNT(date(d))
FROM ship;`,output:`MAX(d) | COUNT(date(d))
2026-9-3 | 2
`,choices:[`('2026-12-01', 2)`,`('2026-9-3', 3)`,`('2026-9-3', 2)`,`('2026-12-01', 3)`],answer:`('2026-9-3', 2)`,feedback:{"('2026-12-01', 3)":`Did you think a date without 0 padding is still read as a date, so MAX picks by date order and date returns a value too?`,"('2026-12-01', 2)":`Did you think date cannot read '2026-9-3', but MAX still picks the latest day in date order?`,"('2026-9-3', 3)":`Did you think MAX picks in text order, but date can still read a date without 0 padding?`},explanation:`MAX(d) compares text. All three values start with '2026-', and the next characters are 1, 9 and 1, so '2026-9-3' is the biggest. date cannot read '2026-9-3', which is not 0-padded, and returns NULL, and COUNT skips NULL and gives 2.`,card:`date-pad`},{type:`summary`,points:["`LENGTH` counts spaces too, and `TRIM` removes only leading and trailing spaces. Nested functions run from the inside out, and each expression in SELECT is computed separately.","`||` joins text, and if either side is NULL the whole result is NULL. Empty text `''` is not NULL.","Numbers in a TEXT column compare and sort from the first character. To treat them as numbers, convert with `CAST(x AS INTEGER)` or `x + 0`.","Dates are 'YYYY-MM-DD' text. Get gaps with `julianday`, a day before or a month later with `date(d, '-1 day')` and `date(d, '+1 month')` (a nonexistent day rolls into the next month), and the year and month with `strftime('%Y-%m', d)`.","`strftime` returns 0-padded text like `'03'`. Text and numbers can never be equal, so `= 2026` is never true; compare with `'2026'` or convert with `+ 0`.","BETWEEN includes both ends, but a value with a time is bigger than the end value. Cut a month as `>= first day AND < first day of next month`.","Unpadded text like `'2026-3-5'` breaks the match between text order and date order, and date functions return NULL for it."]}],covers:{"sql-func-01":[`text-funcs`],"sql-func-02":[`concat`],"sql-func-03":[`dates`,`text-number`],"sql-func-04":[`date-range`],"sql-func-05":[`text-number`],"sql-func-06":[`date-range`,`dates`],"sql-func-07":[`concat`],"sql-func-08":[`text-number`],"sql-func-09":[`dates`,`date-range`],"sql-func-10":[`text-number`,`concat`],"sql-func-11":[`dates`],"sql-func-12":[`text-funcs`,`concat`],"sql-func-13":[`text-funcs`,`concat`],"sql-func-14":[`text-funcs`],"sql-func-15":[`dates`],"sql-func-16":[`text-funcs`],"sql-func-17":[`dates`,`text-funcs`],"sql-func-18":[`text-number`],"sql-func-19":[`text-number`],"sql-func-20":[`date-range`,`dates`,`text-number`],"sql-func-21":[`date-shift`,`dates`],"sql-func-22":[`strftime-text`],"sql-func-23":[`date-pad`,`dates`],"sql-func-24":[`date-pad`,`dates`,`text-funcs`],"sql-func-25":[`text-funcs`],"sql-func-26":[`dates`],"sql-func-27":[`text-funcs`],"sql-func-28":[`text-funcs`]}},{id:`theory-sql-windows`,version:3,concept_id:`sql-windows`,title:`Window functions`,minutes:18,level:`심화`,steps:[{type:`explain`,id:`row-number`,title:`ROW_NUMBER and PARTITION BY`,body:"`function() OVER (…)` is a window function. Unlike GROUP BY, it does not shrink rows; it attaches a computed result to each original row. `ROW_NUMBER() OVER (ORDER BY sec)` lines rows up by sec and numbers them from 1, and adding `PARTITION BY who` splits rows with the same who into groups and restarts at 1 in each group. The ORDER BY inside OVER is the numbering order; the ORDER BY at the very end is only the display order.",code:`-- Full input data (SQLite)
-- CREATE TABLE lap(id, who, sec);
-- INSERT INTO lap VALUES(1,'Min',50);
-- INSERT INTO lap VALUES(2,'Jun',42);
-- INSERT INTO lap VALUES(3,'Min',38);
-- INSERT INTO lap VALUES(4,'Jun',47);
SELECT id, ROW_NUMBER() OVER (
  ORDER BY sec) AS n,
  ROW_NUMBER() OVER (PARTITION BY
  who ORDER BY sec) AS p
FROM lap ORDER BY id;`,trace:["`ROW_NUMBER() OVER (ORDER BY sec)` → fastest first, ids 3, 2, 4, 1 get 1, 2, 3, 4","`OVER (PARTITION BY who ORDER BY sec)` → Min's rows (id 3 at 38 s, id 1 at 50 s) and Jun's rows (ids 2, 4) each start from 1","`ORDER BY id` → keeps the numbers and shows rows in id order → n is **[4, 2, 1, 3]** and p is **[2, 1, 1, 2]**"],output:`id | n | p
1 | 4 | 2
2 | 2 | 1
3 | 1 | 1
4 | 3 | 2
`,mistake:`Thinking the final ORDER BY renumbers the rows. The numbers were already set by the order inside OVER; the final ORDER BY only changes the display order.`,in_code:"In AI-written code you often see `ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC)` giving 1 to each person's most recent record."},{type:`explain`,id:`rank`,title:`Handling ties: RANK · DENSE_RANK`,body:"Functions differ in how they number tied rows. `ROW_NUMBER` gives different numbers even to ties, like 1, 2, 3, and the next key in the ORDER BY inside OVER decides their order. `RANK` gives ties the same number and gives the next row the number of rows ahead of it plus 1, so three people tied for 1st are followed by 4th; `DENSE_RANK` gives the same number but skips nothing, so next is 2nd.",code:`-- Full input data (SQLite)
-- CREATE TABLE test(name, pt);
-- INSERT INTO test VALUES('Min',9);
-- INSERT INTO test VALUES('Jun',9);
-- INSERT INTO test VALUES('Yun',9);
-- INSERT INTO test VALUES('Hana',6);
SELECT name, RANK() OVER (
  ORDER BY pt DESC) AS rk,
  DENSE_RANK() OVER (
  ORDER BY pt DESC) AS dr,
  ROW_NUMBER() OVER (
  ORDER BY pt DESC, name) AS rn
FROM test ORDER BY rn;`,trace:[`Jun, Min and Yun tie at 9 → RANK and DENSE_RANK give all three **1**, and ROW_NUMBER goes by name → **1, 2, 3**`,`Hana (6) → RANK skips 2 and 3 because three people are 1st → **4**`,`DENSE_RANK skips nothing and gives the very next number **2**, and ROW_NUMBER gives **4**`],output:`name | rk | dr | rn
Jun | 1 | 1 | 1
Min | 1 | 1 | 2
Yun | 1 | 1 | 3
Hana | 4 | 2 | 4
`,mistake:`Thinking RANK, like DENSE_RANK, never skips numbers. RANK pushes numbers back by as many places as the tied rows take, so with three people 1st there is no 2nd or 3rd, and next is 4th.`,in_code:"For a condition like 'top 3', the result of `WHERE rk <= 3` depends on the function. To include every tied row use RANK or DENSE_RANK, and for exactly three people use ROW_NUMBER."},{type:`example`,id:`theory-sql-windows-ex1`,kind:`choice`,title:`Bowling score ranks`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE pin(id, pt);
-- INSERT INTO pin VALUES(1,8);
-- INSERT INTO pin VALUES(2,9);
-- INSERT INTO pin VALUES(3,8);
-- INSERT INTO pin VALUES(4,7);
-- INSERT INTO pin VALUES(5,9);
SELECT RANK() OVER (
  ORDER BY pt DESC) AS r
FROM pin ORDER BY pt DESC;`,output:`r
1
1
3
3
5
`,choices:[`[1, 1, 3, 3, 5]`,`[1, 1, 2, 2, 3]`,`[1, 2, 3, 4, 5]`,`[1, 1, 3, 3, 4]`],answer:`[1, 1, 3, 3, 5]`,feedback:{"[1, 1, 2, 2, 3]":`Did you think RANK, like DENSE_RANK, does not skip numbers after a tie?`,"[1, 2, 3, 4, 5]":`Did you think RANK, like ROW_NUMBER, gives tied rows different numbers?`,"[1, 1, 3, 3, 4]":`Did you think numbers are skipped only once rather than after every group of ties?`},explanation:`The two 9s share 1st and take two places, so the two 8s are 3rd. The 8s also take two places, so the 7 is 5th, giving [1, 1, 3, 3, 5].`,card:`rank`},{type:`explain`,id:`filter-window`,title:`Filtering by window function results`,body:"You cannot use a window function's result directly in the WHERE of the same SELECT, because WHERE is computed before window functions. So attach the numbers first in a subquery in the FROM spot, as in `FROM (SELECT …)`, or in a `WITH` from lesson 1, then filter outside with something like `WHERE n = 1`. To pick 1st place in each group, OVER needs PARTITION BY; without it, only the one row that is 1st overall stays.",code:`-- Full input data (SQLite)
-- CREATE TABLE lap(id, who, sec);
-- INSERT INTO lap VALUES(1,'Min',50);
-- INSERT INTO lap VALUES(2,'Jun',42);
-- INSERT INTO lap VALUES(3,'Min',38);
-- INSERT INTO lap VALUES(4,'Jun',47);
SELECT id FROM (SELECT id,
  ROW_NUMBER() OVER (PARTITION BY
  who ORDER BY sec) AS n FROM lap)
WHERE n = 1 ORDER BY id;
SELECT id FROM (SELECT id,
  ROW_NUMBER() OVER (ORDER BY sec)
  AS n FROM lap) WHERE n = 1;`,trace:["`FROM (SELECT … PARTITION BY who …)` → reads the result, numbered fastest first per person, like a table","`WHERE n = 1 ORDER BY id` → only each person's number-1 row → **[2, 3]**",`The second query has no PARTITION BY in OVER, so only id 3, fastest overall, has n 1 → **[3]**`],output:`id
2
3

id
3
`,mistake:"Filtering directly in the same SELECT, as in `WHERE ROW_NUMBER() OVER (…) = 1`. Window functions are computed after WHERE, so you get an error (`misuse of window function`).",in_code:`AI-written 'most recent record per person' code usually attaches numbers with PARTITION BY inside WITH and then picks only the rows numbered 1 outside.`},{type:`example`,id:`theory-sql-windows-ex2`,kind:`choice`,title:`Swimmers ranked by club`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE swim(club, sec);
-- INSERT INTO swim VALUES('Sun',40);
-- INSERT INTO swim VALUES('Sun',33);
-- INSERT INTO swim VALUES('Sun',37);
-- INSERT INTO swim VALUES('Moon',35);
-- INSERT INTO swim VALUES('Star',41);
WITH r AS (SELECT ROW_NUMBER()
  OVER (PARTITION BY club
  ORDER BY sec) AS n FROM swim)
SELECT COUNT(*) FROM r WHERE n <= 2;`,output:`COUNT(*)
4
`,choices:[`3`,`4`,`2`,`5`],answer:`4`,feedback:{2:`Did you think rows are numbered in one line across the whole table even with PARTITION BY?`,5:`Did you think WHERE n <= 2 filters out no rows?`,3:`Did you think only one row per group stays even with n <= 2?`},explanation:`Numbering restarts from 1 in each club. The Sun club has three swimmers, so two of rows 1, 2, 3 stay, and Moon and Star have one swimmer each, so one row numbered 1 stays for each: 4 rows in all.`,card:`filter-window`},{type:`explain`,id:`lag-lead`,title:`Looking at neighboring rows with LAG · LEAD`,body:"`LAG(column) OVER (ORDER BY key)` fetches the value from the row just before in key order, and `LEAD(column)` from the row just after. If there is no row before or after, it is NULL; as in `LAG(column, 1, 0)`, the second argument says how many rows back to look (1 if left out) and the third gives a value to use instead of NULL when there is no such row. So `deg - LAG(deg) OVER (ORDER BY day)` is how much it rose since the day before, and the first day is a subtraction with NULL, so it is NULL. Change the inside of OVER to `ORDER BY day DESC` and 'the row just before' becomes the next day.",code:`-- Full input data (SQLite)
-- CREATE TABLE heat(day, deg);
-- INSERT INTO heat VALUES(1,12);
-- INSERT INTO heat VALUES(2,15);
-- INSERT INTO heat VALUES(3,11);
SELECT day,
  LAG(deg) OVER (ORDER BY day) AS a,
  LAG(deg, 1, 0) OVER (ORDER BY day)
  AS b,
  LEAD(deg) OVER (ORDER BY day) AS c
FROM heat ORDER BY day;`,trace:["`LAG(deg) OVER (ORDER BY day) AS a` → the previous day's temperature; the first day has no row before → **NULL, 12, 15**","`LAG(deg, 1, 0) … AS b` → 0 when there is no row before → **0, 12, 15**","`LEAD(deg) … AS c` → the next day's temperature; the last day has no row after → **15, 11, NULL**"],output:`day | a | b | c
1 | NULL | 0 | 15
2 | 12 | 12 | 11
3 | 15 | 15 | NULL
`,mistake:`Thinking the first row gets 0 even without giving LAG a default. With no row before it is NULL, and any calculation with NULL is NULL too.`,in_code:"In AI-written analysis code you often see `price - LAG(price) OVER (ORDER BY date)` computing the price change from the day before."},{type:`example`,id:`theory-sql-windows-ex3`,kind:`choice`,title:`Units sold each day`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE shelf(day, qty);
-- INSERT INTO shelf VALUES(1,20);
-- INSERT INTO shelf VALUES(2,14);
-- INSERT INTO shelf VALUES(3,9);
SELECT LAG(qty) OVER (ORDER BY day)
  - qty AS sold FROM shelf
ORDER BY day;`,output:`sold
NULL
6
5
`,choices:[`[-20, 6, 5]`,`[-6, -5, NULL]`,`[NULL, -6, -5]`,`[NULL, 6, 5]`],answer:`[NULL, 6, 5]`,feedback:{"[-20, 6, 5]":`Did you think LAG returns 0 when there is no row before?`,"[-6, -5, NULL]":`Did you think LAG fetches the value from the row just after?`,"[NULL, -6, -5]":`Did you think LAG(qty) - qty is today minus yesterday?`},explanation:`LAG(qty) is the previous day's stock in date order. The first day has no row before, so it is NULL, and subtracting from NULL is NULL too. Day 2 is 20 - 14 = 6 and day 3 is 14 - 9 = 5.`,card:`lag-lead`},{type:`explain`,id:`lag-null`,title:`LAG's default is used only when there is no row before`,body:"The third argument 0 in `LAG(column, 1, 0)` is used only when there is no row before at all. If there is a row before but its value is NULL, LAG fetches that NULL as is and does not turn it into 0. LEAD's third argument likewise is used only when there is no row after. To turn empty values into 0 too, wrap LAG's result once more, as in `COALESCE(LAG(column) OVER (…), 0)`.",code:`-- Full input data (SQLite)
-- CREATE TABLE snow(day, cm);
-- INSERT INTO snow VALUES(1,3);
-- INSERT INTO snow VALUES(2,NULL);
-- INSERT INTO snow VALUES(3,5);
SELECT day,
  LAG(cm, 1, 0) OVER (ORDER BY day)
  AS a,
  COALESCE(LAG(cm) OVER (ORDER BY
  day), 0) AS b
FROM snow ORDER BY day;`,trace:["`LAG(cm, 1, 0) … AS a` → day 1 has no row before, so the third argument → **0**; day 2 gets day 1's value → **3**",`Day 3 → the row before, day 2, exists but its value is NULL, so the third argument is not used and it stays → **NULL**`,"`COALESCE(LAG(cm) OVER (…), 0) AS b` → turns every NULL that LAG returned into 0, whatever caused it → **0, 3, 0**"],output:`day | a | b
1 | 0 | 0
2 | 3 | 3
3 | NULL | 0
`,mistake:`Thinking LAG's third argument replaces every NULL. It is used only when there is no row before; if the row before has NULL, the result is NULL too.`,in_code:"In AI-written code, a LAG wrapped in COALESCE, as in `COALESCE(LAG(qty) OVER (ORDER BY day), 0)`, is meant to turn both the first row and empty-value rows into 0."},{type:`example`,id:`theory-sql-windows-ex5`,kind:`choice`,title:`Next day's visitor count`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE visit(day, n);
-- INSERT INTO visit VALUES(1,NULL);
-- INSERT INTO visit VALUES(2,7);
-- INSERT INTO visit VALUES(3,NULL);
-- INSERT INTO visit VALUES(4,5);
SELECT LEAD(n, 1, 0) OVER (
  ORDER BY day) AS nx
FROM visit ORDER BY day;`,output:`nx
7
NULL
5
0
`,choices:[`[0, NULL, 7, NULL]`,`[7, NULL, 5, 0]`,`[7, 0, 5, 0]`,`[7, 0, 5, NULL]`],answer:`[7, NULL, 5, 0]`,feedback:{"[7, 0, 5, 0]":`Did you think the third argument 0 goes in not only when there is no row after but also when the next row's value is NULL?`,"[7, 0, 5, NULL]":`Did you think the third argument replaces rows whose value is NULL, while the last day, with no row after, stays NULL?`,"[0, NULL, 7, NULL]":`Did you think LEAD, like LAG, fetches the value from the row just before?`},explanation:`LEAD(n, 1, 0) fetches the next day's n in date order. Day 1 gets day 2's 7, and day 3 gets day 4's 5. Day 2 has a next row whose value is NULL, so it stays NULL, and day 4 has no next row, so it uses the third argument 0.`,card:`lag-null`},{type:`explain`,id:`frame`,title:`Running totals that lump equal values together`,body:"With only ORDER BY in OVER, the default range being added is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, that is, 'everything from the start through the rows whose sort value equals the current row's'. So rows with the same sort value (ties) get the same running total. Add a key that never repeats, as in `ORDER BY wk, no`, or set the range with ROWS from lesson 2, and rows are added one at a time. Adding PARTITION BY restarts the running total in each group.",code:`-- Full input data (SQLite)
-- CREATE TABLE pay(no, wk, won);
-- INSERT INTO pay VALUES(1,1,4);
-- INSERT INTO pay VALUES(2,1,2);
-- INSERT INTO pay VALUES(3,2,5);
-- INSERT INTO pay VALUES(4,2,1);
SELECT no,
  SUM(won) OVER (ORDER BY wk) AS a,
  SUM(won) OVER (ORDER BY wk, no)
  AS b,
  SUM(won) OVER (PARTITION BY wk
  ORDER BY no) AS c
FROM pay ORDER BY no;`,trace:["`OVER (ORDER BY wk) AS a` → week 1's two rows have the same sort value and are added together, so both are **6**, and week 2's two rows are both **12**","`OVER (ORDER BY wk, no) AS b` → no ties, so one row at a time → **4, 6, 11, 12**","`OVER (PARTITION BY wk ORDER BY no) AS c` → restarts each week → **4, 6, 5, 6**"],output:`no | a | b | c
1 | 6 | 4 | 4
2 | 6 | 6 | 6
3 | 12 | 11 | 5
4 | 12 | 12 | 6
`,mistake:`Thinking a running total with only ORDER BY always adds one row at a time. Rows with the same sort value are added all at once and get the same value.`,in_code:"In a daily running sales report, several orders on the same day make the running total jump at once. A line in AI-written code that adds one more key, as in `OVER (ORDER BY date, id)`, is there to prevent that."},{type:`example`,id:`theory-sql-windows-ex4`,kind:`choice`,title:`Points gathered over two weeks`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE pts(no, wk, p);
-- INSERT INTO pts VALUES(1,1,5);
-- INSERT INTO pts VALUES(2,1,2);
-- INSERT INTO pts VALUES(3,2,4);
SELECT SUM(p) OVER (ORDER BY wk)
FROM pts ORDER BY no;`,output:`SUM(p) OVER (ORDER BY wk)
7
7
11
`,choices:[`[5, 7, 11]`,`[7, 7, 4]`,`[11, 11, 11]`,`[7, 7, 11]`],answer:`[7, 7, 11]`,feedback:{"[5, 7, 11]":`Did you think a running total with only ORDER BY also adds the same week's rows one at a time?`,"[7, 7, 4]":`Did you think the running total restarts when the week changes?`,"[11, 11, 11]":`Did you think the overall total is attached regardless of the ORDER BY inside OVER?`},explanation:`With only ORDER BY in OVER, it adds everything through the rows whose wk equals the current row's, all at once. Week 1's two rows both get 5 + 2 = 7, and the week 2 row gets 7 + 4 = 11.`,card:`frame`},{type:`explain`,id:`whole`,title:`OVER without ORDER BY covers the whole group`,body:"When the OVER on an aggregate function like SUM or COUNT has no ORDER BY, the range is the whole group, not 'from the start to the current row'. So with empty parentheses, as in `SUM(won) OVER ()`, the whole table's total is attached to every row alike, and `OVER (PARTITION BY shop)` attaches the total of the entire shop group the row belongs to. Unlike GROUP BY, rows do not shrink, so you can see each row's own value next to the overall value. For a running total within a group, put ORDER BY inside OVER too (rows with the same sort value are added together, as in the previous card).",code:`-- Full input data (SQLite)
-- CREATE TABLE sale(id, shop, won);
-- INSERT INTO sale VALUES(1,'A',3);
-- INSERT INTO sale VALUES(2,'B',5);
-- INSERT INTO sale VALUES(3,'A',4);
SELECT id, SUM(won) OVER () AS a,
  SUM(won) OVER (PARTITION BY shop)
  AS b,
  SUM(won) OVER (PARTITION BY shop
  ORDER BY id) AS c
FROM sale ORDER BY id;`,trace:["`SUM(won) OVER () AS a` → empty parentheses make the range the whole table → 3 + 5 + 4 = 12 on all three rows → **12, 12, 12**","`OVER (PARTITION BY shop) AS b` → no ORDER BY, so the whole shop group → shop A's two rows get **7** and shop B's row gets **5**","`OVER (PARTITION BY shop ORDER BY id) AS c` → with ORDER BY, it adds only up to the current row within the group → **3, 5, 7**","`FROM sale ORDER BY id;` → all three rows stay and show in id order"],output:`id | a | b | c
1 | 12 | 7 | 3
2 | 12 | 5 | 5
3 | 12 | 7 | 7
`,mistake:"Thinking `PARTITION BY` alone gives a running total within the group. Without ORDER BY, every row in the group gets the same total.",in_code:"In AI-written report queries you often see `won * 100.0 / SUM(won) OVER ()` attaching each row's share of the total and `COUNT(*) OVER (PARTITION BY team)` attaching the size of the row's team."},{type:`example`,id:`theory-sql-windows-ex6`,kind:`choice`,title:`Attaching class sizes`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE kid(id, team);
-- INSERT INTO kid VALUES(1,'Sun');
-- INSERT INTO kid VALUES(2,'Moon');
-- INSERT INTO kid VALUES(3,'Sun');
-- INSERT INTO kid VALUES(4,'Sun');
SELECT COUNT(*) OVER (PARTITION BY
  team) AS n FROM kid ORDER BY id;`,output:`n
3
1
3
3
`,choices:[`[3, 1, 3, 3]`,`[1, 1, 2, 3]`,`[4, 4, 4, 4]`,`[3, 1]`],answer:`[3, 1, 3, 3]`,feedback:{"[1, 1, 2, 3]":`Did you think PARTITION BY alone counts cumulatively, one row at a time, within the group?`,"[4, 4, 4, 4]":`Did you think the whole table's row count is attached even with PARTITION BY?`,"[3, 1]":`Did you think PARTITION BY, like GROUP BY, shrinks each group into one row?`},explanation:`OVER has no ORDER BY, so the range is the whole class the row belongs to. Ids 1, 3 and 4 in the Sun class all get the Sun class's row count 3, id 2 in the Moon class gets 1, and no rows shrink, so all four rows stay.`,card:`whole`},{type:`explain`,id:`moving`,title:`A moving range with ROWS BETWEEN`,body:"`ROWS BETWEEN start AND end` sets which rows to compute over, relative to the current row. `UNBOUNDED PRECEDING` (the very first row) goes only in start and `UNBOUNDED FOLLOWING` (the very last row) only in end, and between them you can use `n PRECEDING` (n rows before), `CURRENT ROW` and `n FOLLOWING` (n rows after). The start cannot come after the end. `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW` adds only two rows, the one just before and the current one, so the range moves one row at a time. The first row, with no row before, is not NULL; it is just the sum of its own row, the only one in range.",code:`-- Full input data (SQLite)
-- CREATE TABLE cups(day, n);
-- INSERT INTO cups VALUES(1,4);
-- INSERT INTO cups VALUES(2,6);
-- INSERT INTO cups VALUES(3,1);
-- INSERT INTO cups VALUES(4,5);
SELECT day, SUM(n) OVER (
  ORDER BY day ROWS BETWEEN
  1 PRECEDING AND CURRENT ROW)
  AS two FROM cups
ORDER BY day;`,trace:["`ORDER BY day ROWS BETWEEN 1 PRECEDING AND CURRENT ROW` → in date order, adds only two rows: the one just before and the current one",`Day 1 → no row before, so only its own value → **4**. It does not become NULL`,`Day 2 → 4 + 6 = **10**, day 3 → 6 + 1 = **7**, day 4 → 1 + 5 = **6**. The range moves one row at a time and older rows drop out`],output:`day | two
1 | 4
2 | 10
3 | 7
4 | 6
`,mistake:`Thinking the first row, whose range is short, becomes NULL. Only the rows in range are computed, so the first row is the sum of its own single value.`,in_code:"In AI-written analysis code you often see `AVG(value) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)` computing a 7-day moving average. Remember that if days are missing, it covers 7 rows, not 7 days."},{type:`example`,id:`theory-sql-windows-ex7`,kind:`choice`,title:`Sales in three-day windows`,prompt:`Pick the result of this SQL.`,code:`-- Full input data (SQLite)
-- CREATE TABLE sold(day, n);
-- INSERT INTO sold VALUES(1,2);
-- INSERT INTO sold VALUES(2,5);
-- INSERT INTO sold VALUES(3,1);
-- INSERT INTO sold VALUES(4,3);
SELECT SUM(n) OVER (ORDER BY day
  ROWS BETWEEN 2 PRECEDING AND
  CURRENT ROW) AS s
FROM sold ORDER BY day;`,output:`s
2
7
8
9
`,choices:[`[2, 7, 6, 4]`,`[2, 7, 8, 9]`,`[2, 7, 8, 11]`,`[NULL, NULL, 8, 9]`],answer:`[2, 7, 8, 9]`,feedback:{"[2, 7, 8, 11]":`Did you think it becomes a running total from the first row even when the start is 2 PRECEDING?`,"[NULL, NULL, 8, 9]":`Did you think the first two days, which lack two rows before them, become NULL?`,"[2, 7, 6, 4]":`Did you think 2 PRECEDING AND CURRENT ROW means two rows including the current one?`},explanation:`The range runs from two rows before to the current row, at most three rows. Day 1 is its own value 2, day 2 is 2 + 5 = 7, day 3 is 2 + 5 + 1 = 8, and on day 4, day 1 leaves the range, giving 5 + 1 + 3 = 9.`,card:`moving`},{type:`summary`,points:["A window function with `OVER (…)` attaches a value to each row without shrinking rows. `PARTITION BY` restarts the calculation in each group, and the final ORDER BY only sets the display order.","`ROW_NUMBER` gives different numbers even to ties, `RANK` skips after a shared number, and `DENSE_RANK` does not skip.",`Window function results cannot be used in the WHERE of the same SELECT. Attach them first in a FROM subquery or WITH, then filter outside.`,"`LAG` fetches the value from the row before and `LEAD` from the row after. With no such row it is NULL, and the third argument is used only then, so if the neighboring row's value is NULL it stays NULL.",`A running total with only ORDER BY adds rows with the same sort value all at once. To add one row at a time, add a key that never repeats.`,"Without ORDER BY inside OVER, the range is the whole group. `OVER ()` attaches the whole table's value to each row and `OVER (PARTITION BY …)` the whole group's value.","Setting a range like `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW` computes over only the rows in it, and a first row short of rows before it uses only the rows that exist."]}],covers:{"sql-window-01":[`rank`,`filter-window`],"sql-window-02":[`row-number`],"sql-window-03":[`lag-lead`],"sql-window-04":[`filter-window`,`row-number`],"sql-window-05":[`frame`,`row-number`],"sql-window-06":[`row-number`,`lag-lead`],"sql-window-07":[`rank`,`row-number`,`filter-window`],"sql-window-08":[`filter-window`,`lag-lead`],"sql-window-09":[`rank`,`row-number`],"sql-window-10":[`frame`,`row-number`],"sql-window-11":[`lag-lead`,`filter-window`],"sql-window-12":[`rank`,`filter-window`],"sql-window-13":[`row-number`,`frame`],"sql-window-14":[`lag-lead`,`filter-window`],"sql-window-15":[`row-number`,`rank`,`filter-window`],"sql-window-16":[`frame`],"sql-window-17":[`lag-lead`],"sql-window-18":[`lag-lead`,`filter-window`],"sql-window-19":[`row-number`,`filter-window`],"sql-window-20":[`frame`,`row-number`],"sql-window-21":[`frame`,`row-number`],"sql-window-22":[`lag-null`,`lag-lead`],"sql-window-23":[`whole`,`frame`,`filter-window`],"sql-window-24":[`moving`],"sql-window-25":[`moving`,`filter-window`],"sql-window-26":[`moving`,`filter-window`],"sql-window-28":[`whole`,`filter-window`],"sql-window-27":[`frame`,`whole`,`moving`]}},{id:`theory-sql-modify`,version:3,concept_id:`sql-modify`,title:`Changing data and constraints`,minutes:16,level:`심화`,steps:[{type:`explain`,id:`update`,title:`UPDATE picks its targets with WHERE`,body:"`UPDATE table SET column = value WHERE condition` changes that column to the new value in rows where the condition is true. In `SET n = n + 1`, the n on the right is the value before the change. Leave out WHERE and every row in the table changes, and SQLite runs it without any warning or error. So it is a safe habit to first run a SELECT with the same WHERE to check the target rows before changing anything.",code:`-- Full input data (SQLite)
-- CREATE TABLE jars(id, n);
-- INSERT INTO jars VALUES(1,5);
-- INSERT INTO jars VALUES(2,8);
-- INSERT INTO jars VALUES(3,2);
UPDATE jars SET n = n + 1
WHERE id = 3;
SELECT n FROM jars;
UPDATE jars SET n = 0;
SELECT n FROM jars;`,trace:["`UPDATE jars SET n = n + 1 WHERE id = 3;` → only row 3 changes, adding 1 to its original 2 to make 3","`SELECT n FROM jars;` → **5, 8, 3**","`UPDATE jars SET n = 0;` → no WHERE, so all three rows become 0","`SELECT n FROM jars;` → **0, 0, 0**"],output:`n
5
8
3

n
0
0
0
`,mistake:`Thinking an UPDATE without WHERE raises an error. SQLite quietly changes every row.`,in_code:"Production code picks exactly the rows to change, as in `UPDATE … WHERE id = ?`, and checks the number of changed rows (Python's `cursor.rowcount`) after running it."},{type:`example`,id:`theory-sql-modify-ex1`,kind:`choice`,title:`Fixing scores twice`,prompt:`Run the SQL from the top, then pick the result of the last SELECT.`,code:`-- Full input data (SQLite)
-- CREATE TABLE score(id, pt);
-- INSERT INTO score VALUES(1,5);
-- INSERT INTO score VALUES(2,8);
UPDATE score SET pt = pt * 2
WHERE pt < 6;
UPDATE score SET pt = pt + 1;
SELECT pt FROM score ORDER BY id;`,output:`pt
11
9
`,choices:[`[11, 9]`,`[10, 8]`,`[11, 17]`,`[11, 8]`],answer:`[11, 9]`,feedback:{"[10, 8]":`Did you think an UPDATE without WHERE changes no rows?`,"[11, 17]":`Did you think the first UPDATE doubles every row even with WHERE pt < 6?`,"[11, 8]":`Did you think the second UPDATE applies only to the row changed just before?`},explanation:`The first UPDATE changes only id 1, where pt < 6, to 5 × 2 = 10. The second UPDATE has no WHERE, so it adds 1 to both rows, giving 11 and 9.`,card:`update`},{type:`explain`,id:`multi-set`,title:`Several SETs read the values from before the change`,body:"When SET lists several columns with commas, as in `UPDATE table SET a = b, b = a`, every right-hand expression reads that row's values from before the change. The new values are not applied one by one from the leftmost SET but computed and stored all at once, so this single statement swaps the two values. Split the UPDATE into two statements and the second reads the value the first already changed, so nothing gets swapped.",code:`-- Full input data (SQLite)
-- CREATE TABLE game(id, home, away);
-- INSERT INTO game VALUES(1,2,5);
UPDATE game SET home = away,
  away = home;
SELECT home, away FROM game;
UPDATE game SET home = away;
UPDATE game SET away = home;
SELECT home, away FROM game;`,trace:["`UPDATE game SET home = away, away = home;` → both right-hand expressions read the values from before the change (home 2, away 5)","`SELECT home, away FROM game;` → 5 goes into home and 2 into away at the same time, swapping them → **5 | 2**","`UPDATE game SET home = away;` → from 5 | 2, try swapping again with two statements. The first sets home to away's value 2","`UPDATE game SET away = home;` → the second reads home, already changed to 2 → **2 | 2**. Nothing is swapped and the 5 is lost"],output:`home | away
5 | 2

home | away
2 | 2
`,mistake:"Thinking the SETs change one by one from the left, so `SET a = b, b = a` makes both columns the same value. Within one statement, every right-hand expression reads the values from before the change.",in_code:"In AI-written code, even if the column being cleared comes first, as in `SET today = 0, total = total + today`, SQLite adds the original today value to total. MySQL evaluates SETs left to right, so the same line adds 0; be careful when moving to another database."},{type:`example`,id:`theory-sql-modify-ex6`,kind:`choice`,title:`Shifting duty by one day`,prompt:`Run the SQL from the top, then pick the result of the last SELECT.`,code:`-- Full input data (SQLite)
-- CREATE TABLE duty(wk, mon, tue, wed);
-- INSERT INTO duty VALUES(1,'Min','Jun','Yun');
UPDATE duty SET mon = tue,
  tue = wed, wed = mon;
SELECT mon, tue, wed FROM duty;`,output:`mon | tue | wed
Jun | Yun | Min
`,choices:[`('Jun', 'Yun', 'Jun')`,`('Min', 'Min', 'Min')`,`('Yun', 'Min', 'Jun')`,`('Jun', 'Yun', 'Min')`],answer:`('Jun', 'Yun', 'Min')`,feedback:{"('Jun', 'Yun', 'Jun')":`Did you think the SETs change one by one from the left, so wed = mon reads the already changed mon?`,"('Min', 'Min', 'Min')":`Did you think the SETs change one by one from the rightmost, so earlier SETs read values changed later in the line?`,"('Yun', 'Min', 'Jun')":`Did you think mon = tue moves mon's value into tue, that is, the left column's value goes to the right column?`},explanation:`All three right-hand expressions read the values from before the change (Min, Jun, Yun). mon gets Jun, tue's original value; tue gets Yun, wed's original; and wed gets Min, mon's original, so everyone shifts by one day.`,card:`multi-set`},{type:`explain`,id:`transaction`,title:`BEGIN · COMMIT · ROLLBACK`,body:"Starting a transaction (a bundle of several changes treated as one) with `BEGIN` means `COMMIT` confirms every change inside it and `ROLLBACK` returns everything to the starting state. A transaction only bundles changes so you can undo them when something goes wrong; it never undoes them by itself. An UPDATE that matches no rows, like `WHERE id = 7`, is not an error but finishes after changing 0 rows, so committing as is confirms only the earlier changes.",code:`-- Full input data (SQLite)
-- CREATE TABLE memo(id, txt);
-- INSERT INTO memo VALUES(1,'laundry');
-- INSERT INTO memo VALUES(2,'workout');
BEGIN;
DELETE FROM memo;
SELECT COUNT(*) FROM memo;
ROLLBACK;
UPDATE memo SET txt = 'reading'
WHERE id = 7;
SELECT txt FROM memo;`,trace:["`BEGIN;` → starts a transaction","`SELECT COUNT(*)` after `DELETE FROM memo;` → inside the transaction the rows are deleted → **0**","`ROLLBACK;` → undoes every change since BEGIN, so the two rows are back","`UPDATE … WHERE id = 7;` → there is no row 7, so it changes 0 rows and finishes without error → the last result is **laundry, workout**"],output:`COUNT(*)
0

txt
laundry
workout
`,mistake:`Thinking an UPDATE that matches no rows is an error, so the transaction will undo things on its own. Changing 0 rows is a normal run, so committing as is confirms only the earlier changes.`,in_code:"AI-written code for things like transfers puts several UPDATEs after `BEGIN`, then runs `ROLLBACK` if the changed row count (`cursor.rowcount`) is not 1 and `COMMIT` if it is."},{type:`example`,id:`theory-sql-modify-ex2`,kind:`choice`,title:`Undoing a shopping cart`,prompt:`Run the SQL from the top, then pick the result of the last SELECT.`,code:`-- Full input data (SQLite)
-- CREATE TABLE cart(item, n);
-- INSERT INTO cart VALUES('fig',2);
-- INSERT INTO cart VALUES('lime',3);
BEGIN;
UPDATE cart SET n = n + 1;
ROLLBACK;
UPDATE cart SET n = n * 10
WHERE item = 'pear';
SELECT SUM(n) FROM cart;`,output:`SUM(n)
5
`,choices:[`Error`,`5`,`7`,`50`],answer:`5`,feedback:{7:`Did you think the changes after BEGIN stay even after ROLLBACK?`,50:`Did you think UPDATE applies to every row when no row matches WHERE?`,Error:`Did you think an UPDATE that matches no rows raises an error?`},explanation:`The 1 added after BEGIN is completely undone by ROLLBACK. No row has item 'pear', so the second UPDATE changes 0 rows and finishes without error, and the total stays at the original 2 + 3 = 5.`,card:`transaction`},{type:`explain`,id:`constraints`,title:`UNIQUE constraints and NULL`,body:"A column with a `UNIQUE` constraint (a rule set on a table) cannot take a value that is already there; trying gives an error. But NULL means 'no value', so NULLs never count as equal to each other, and a UNIQUE column can take NULL many times (SQL Server accepts only one NULL). If a value must be present, add `NOT NULL` as well. `INSERT OR IGNORE` quietly skips only the rows that break a constraint and inserts the rest.",code:`-- Full input data (SQLite)
-- CREATE TABLE nick(name UNIQUE);
-- INSERT INTO nick VALUES('spring');
-- INSERT INTO nick VALUES(NULL);
INSERT OR IGNORE INTO nick
VALUES('spring'),('rain'),(NULL);
SELECT COUNT(*), COUNT(name)
FROM nick;`,trace:["`INSERT OR IGNORE … VALUES('spring'),('rain'),(NULL)` → spring is already there and is skipped; rain and NULL go in",`The new NULL does not count as equal to the existing NULL, so it does not break UNIQUE`,"`SELECT COUNT(*), COUNT(name)` → four rows (spring, NULL, rain, NULL), two of which have a name → **(4, 2)**"],output:`COUNT(*) | COUNT(name)
4 | 2
`,mistake:`Thinking a UNIQUE column takes NULL only once. NULLs are never equal to each other, so several can go in.`,in_code:"In member tables you often see a column with both constraints, like `email TEXT NOT NULL UNIQUE`. `INSERT OR IGNORE` is SQLite syntax; other databases write something like `ON CONFLICT DO NOTHING`."},{type:`example`,id:`theory-sql-modify-ex3`,kind:`choice`,title:`Registering entry codes`,prompt:`Run the SQL from the top, then pick the result of the last SELECT.`,code:`-- Full input data (SQLite)
-- CREATE TABLE pass(code UNIQUE);
-- INSERT INTO pass VALUES('K1');
INSERT OR IGNORE INTO pass VALUES
('K1'),('K2'),('K2'),(NULL),(NULL);
SELECT code FROM pass ORDER BY code;`,output:`code
NULL
NULL
K1
K2
`,choices:[`['K1', 'K2']`,`[NULL, 'K1', 'K2']`,`[NULL, NULL, 'K1', 'K1', 'K2', 'K2']`,`[NULL, NULL, 'K1', 'K2']`],answer:`[NULL, NULL, 'K1', 'K2']`,feedback:{"['K1', 'K2']":`Did you think NULL also trips UNIQUE, so none of them can go in?`,"[NULL, 'K1', 'K2']":`Did you think a UNIQUE column takes NULL only once?`,"[NULL, NULL, 'K1', 'K1', 'K2', 'K2']":`Did you think OR IGNORE lets every row in regardless of constraints?`},explanation:`K1 is already there, and the second K2 clashes with the K2 just inserted, so both are skipped. NULLs never count as the same value, so both go in, and sorting puts NULL first.`,card:`constraints`},{type:`explain`,id:`upsert`,title:`ON CONFLICT: update if present, insert if not`,body:"`INSERT … ON CONFLICT(column) DO UPDATE SET …` updates the existing row instead of raising an error when the new row clashes with that column's UNIQUE constraint or primary key (a column that must differ in every row). Rows that do not clash simply go in (this is called an upsert). Inside DO UPDATE, a bare `n` (or `inv.n`) is the value already in the table, and `excluded.n` is the value of the new row that clashed. With `DO NOTHING`, clashing rows are skipped.",code:`-- Full input data (SQLite)
-- CREATE TABLE inv(item UNIQUE, n);
-- INSERT INTO inv VALUES('ball',4);
-- INSERT INTO inv VALUES('cup',2);
INSERT INTO inv
VALUES('ball',3),('pen',1)
ON CONFLICT(item)
DO UPDATE SET n = n + excluded.n;
SELECT item, n FROM inv
ORDER BY item;`,trace:["`VALUES('ball',3),('pen',1)` → ball is already there and clashes; pen is a new row and goes straight in","`DO UPDATE SET n = n + excluded.n` → in the clashing ball row, adds the new value 3 to the existing n 4, giving 7","`SELECT item, n FROM inv ORDER BY item;` → **ball | 7**, **cup | 2**, **pen | 1**"],output:`item | n
ball | 7
cup | 2
pen | 1
`,mistake:"Thinking `SET n = excluded.n` also adds. It throws away the existing value and overwrites it with the new one. To add, write both, as in `n + excluded.n`.",in_code:"In AI-written sync and aggregation code you often see lines that add if present and insert if not, like `ON CONFLICT(key) DO UPDATE SET count = count + excluded.count`. Other databases use `MERGE` or `ON DUPLICATE KEY UPDATE`."},{type:`example`,id:`theory-sql-modify-ex4`,kind:`choice`,title:`Recounting menu votes`,prompt:`Run the SQL from the top, then pick the result of the last SELECT.`,code:`-- Full input data (SQLite)
-- CREATE TABLE vote(menu UNIQUE, n);
-- INSERT INTO vote VALUES('broth',2);
-- INSERT INTO vote VALUES('rice',5);
INSERT INTO vote
VALUES('broth',1),('stew',4)
ON CONFLICT(menu)
DO UPDATE SET n = excluded.n;
SELECT n FROM vote ORDER BY menu;`,output:`n
1
5
4
`,choices:[`[1, 5, 4]`,`[3, 5, 4]`,`[2, 5, 4]`,`[1, 5]`],answer:`[1, 5, 4]`,feedback:{"[3, 5, 4]":`Did you think SET n = excluded.n adds the new value to the existing one?`,"[2, 5, 4]":`Did you think a clashing row keeps its existing value even with DO UPDATE?`,"[1, 5]":`Did you think new rows that do not clash are not inserted when you use ON CONFLICT?`},explanation:`Broth is already there and clashes, and DO UPDATE overwrites its existing value 2 with the new value 1. Stew does not clash and goes in as is, so in menu order (broth, rice, stew) it is [1, 5, 4].`,card:`upsert`},{type:`explain`,id:`conflict-where`,title:`Conditionally updating only clashing rows: DO UPDATE … WHERE`,body:"Inserting several rows without OR IGNORE or ON CONFLICT raises an error if even one row trips UNIQUE. By default the whole statement is canceled, so none of the other rows go in either, even those that did not clash. `ON CONFLICT(column) DO UPDATE SET … WHERE condition` checks the condition for each clashing row and updates only when it is true, leaving the existing row alone when it is false. This WHERE applies only to clashing rows, so new rows that do not clash go in regardless of the condition. Inside WHERE too, a bare column is the existing value and `excluded.column` is the value you tried to insert.",code:`-- Full input data (SQLite)
-- CREATE TABLE best(name UNIQUE, pt);
-- INSERT INTO best VALUES('Min',8);
-- INSERT INTO best VALUES('Jun',5);
INSERT INTO best VALUES('Min',6),
  ('Jun',9),('Yun',2)
ON CONFLICT(name) DO UPDATE
SET pt = excluded.pt
WHERE excluded.pt > pt;
SELECT * FROM best ORDER BY name;`,trace:["`INSERT INTO best VALUES('Min',6), ('Jun',9),('Yun',2)` → Min and Jun are already there and clash; Yun is a new row. Without ON CONFLICT, Min would raise a UNIQUE error and none of the three rows, Yun included, would go in","`ON CONFLICT(name) DO UPDATE SET pt = excluded.pt` → instead of an error, clashing rows become candidates for updating to the new score","`WHERE excluded.pt > pt` → for Min the new value 6 is not greater than the existing 8, so it stays **8**; for Jun 9 > 5, so it becomes **9**","`SELECT * FROM best ORDER BY name;` → Yun, which did not clash, goes in regardless of the condition → **Jun | 9**, **Min | 8**, **Yun | 2**"],output:`name | pt
Jun | 9
Min | 8
Yun | 2
`,mistake:`Thinking the WHERE after DO UPDATE also filters new rows. WHERE only decides whether to update a clashing row; rows that do not clash go in regardless of the condition.`,in_code:"In AI-written sync code you often see lines that overwrite only when the record is newer, like `ON CONFLICT(id) DO UPDATE SET … WHERE excluded.updated_at > updated_at`."},{type:`example`,id:`theory-sql-modify-ex7`,kind:`choice`,title:`Recording only the lowest price`,prompt:`Run the SQL from the top, then pick the result of the last SELECT.`,code:`-- Full input data (SQLite)
-- CREATE TABLE low(item UNIQUE, won);
-- INSERT INTO low VALUES('pen',5);
-- INSERT INTO low VALUES('cup',7);
INSERT INTO low VALUES('pen',6),
  ('cup',4),('ball',9)
ON CONFLICT(item) DO UPDATE
SET won = excluded.won
WHERE excluded.won < won;
SELECT SUM(won) FROM low;`,output:`SUM(won)
18
`,choices:[`12`,`18`,`9`,`19`],answer:`18`,feedback:{9:`Did you think WHERE also filters out ball, a new row that does not clash?`,19:`Did you think every clashing row gets the new value even when DO UPDATE has a WHERE?`,12:`Did you think the whole statement is canceled if any row clashes, even with ON CONFLICT?`},explanation:`For pen the new value 6 is not less than the existing 5, so it stays 5; for cup 4 < 7, so it becomes 4. Ball does not clash and goes in as 9 regardless of WHERE, so the total is 5 + 4 + 9 = 18.`,card:`conflict-where`},{type:`explain`,id:`delete-null`,title:`DELETE and NULL in NOT IN`,body:"`DELETE FROM table WHERE condition` deletes rows where the condition is true, and without WHERE it deletes every row. The condition works just like WHERE in SELECT, so lesson 1's NOT IN trap shows up here too. If the subquery list has even one NULL, NOT IN is never true for any row, so nothing gets deleted. Remove NULL from the list (`WHERE kid IS NOT NULL`) or use NOT EXISTS, and it deletes as intended.",code:`-- Full input data (SQLite)
-- CREATE TABLE kids(id);
-- INSERT INTO kids VALUES(1),(2);
-- INSERT INTO kids VALUES(3);
-- CREATE TABLE ride(kid);
-- INSERT INTO ride VALUES(2),(NULL);
DELETE FROM kids WHERE id NOT IN
  (SELECT kid FROM ride);
SELECT COUNT(*) FROM kids;
DELETE FROM kids WHERE id NOT IN
  (SELECT kid FROM ride
  WHERE kid IS NOT NULL);
SELECT id FROM kids;`,trace:["`id NOT IN (SELECT kid FROM ride)` → the list is (2, NULL), so even for ids 1 and 3 `<> NULL` is unknown → no rows are deleted","`SELECT COUNT(*) FROM kids;` → unchanged → **3**","`WHERE kid IS NOT NULL` → removes NULL from the list, leaving only (2), so ids 1 and 3 are deleted","`SELECT id FROM kids;` → **[2]**"],output:`COUNT(*)
3

id
2
`,mistake:`Thinking an empty SELECT result and a DELETE that deletes nothing are separate matters. It is the same condition, so before running, SELECT with the same WHERE to check the target rows first.`,in_code:"When you see `DELETE FROM … WHERE id NOT IN (SELECT …)` in AI-written cleanup code, first check whether the inner column can contain NULL. If it can, switching to NOT EXISTS is safer."},{type:`example`,id:`theory-sql-modify-ex5`,kind:`choice`,title:`Clearing out books never lent`,prompt:`Run the SQL from the top, then pick the result of the last SELECT.`,code:`-- Full input data (SQLite)
-- CREATE TABLE books(id);
-- INSERT INTO books VALUES(1),(2);
-- INSERT INTO books VALUES(3);
-- CREATE TABLE lend(book);
-- INSERT INTO lend VALUES(3),(NULL);
DELETE FROM books WHERE NOT EXISTS
  (SELECT 1 FROM lend
  WHERE lend.book = books.id);
SELECT id FROM books;`,output:`id
3
`,choices:[`[3]`,`[1, 2, 3]`,`[1, 2]`],answer:`[3]`,feedback:{"[1, 2, 3]":`Did you think NOT EXISTS, like NOT IN, deletes no rows when the inner table has a NULL?`,"[1, 2]":`Did you think NOT EXISTS deletes the rows that have a match?`},explanation:`NOT EXISTS checks each book for a matching lending record. Book 3 has a match and stays, while books 1 and 2 have none and are deleted. The NULL record simply matches no book.`,card:`delete-null`},{type:`summary`,points:["`UPDATE … SET … WHERE` and `DELETE FROM … WHERE` change or delete only rows where WHERE is true, and without WHERE every row is a target. Like the n in `SET n = n + 1`, every right-hand expression in SET reads the value from before the change, so `SET a = b, b = a` swaps the two values.","Changes after `BEGIN` are confirmed with `COMMIT` and undone with `ROLLBACK`. An UPDATE that matches no rows is not an error; it changes 0 rows.","A UNIQUE column cannot take the same value again, but it can take many NULLs. `INSERT OR IGNORE` skips only the rows that break the rule.","In `ON CONFLICT(column) DO UPDATE SET n = n + excluded.n`, n is the existing value and `excluded.n` is the value you tried to insert.","An INSERT without OR IGNORE or ON CONFLICT errors out if even one row clashes, and none of that statement's rows go in. `DO UPDATE … WHERE` updates a clashing row only when the condition is true and still inserts new rows.","If a `NOT IN` subquery has NULL, DELETE deletes nothing either. Remove the NULL or use NOT EXISTS."]}],covers:{"sql-change-01":[`update`],"sql-change-02":[`constraints`],"sql-change-03":[`transaction`,`update`],"sql-change-04":[`upsert`],"sql-change-05":[`delete-null`],"sql-change-06":[`transaction`,`update`],"sql-change-07":[`constraints`],"sql-change-08":[`update`,`constraints`,`delete-null`],"sql-change-09":[`upsert`,`constraints`],"sql-change-10":[`delete-null`],"sql-change-11":[`transaction`,`update`],"sql-change-12":[`transaction`,`update`],"sql-change-13":[`upsert`,`constraints`],"sql-change-14":[`delete-null`],"sql-change-15":[`update`],"sql-change-16":[`upsert`],"sql-change-17":[`update`],"sql-change-18":[`upsert`,`update`],"sql-change-19":[`upsert`,`constraints`],"sql-change-20":[`update`],"sql-change-21":[`constraints`,`upsert`],"sql-change-22":[`multi-set`,`update`],"sql-change-23":[`conflict-where`,`upsert`],"sql-change-24":[`transaction`,`update`,`delete-null`],"sql-change-25":[`update`],"sql-change-26":[`upsert`,`conflict-where`],"sql-change-27":[`upsert`]}}]};export{e as default};